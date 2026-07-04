package com.lifeos.service;

import com.lifeos.document.RefreshToken;
import com.lifeos.document.Role;
import com.lifeos.document.User;
import com.lifeos.dto.*;
import com.lifeos.exception.BadRequestException;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.UserMapper;
import com.lifeos.repository.RefreshTokenRepository;
import com.lifeos.repository.UserRepository;
import com.lifeos.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Collections;
import java.util.HashSet;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private UserMapper userMapper;

    @Autowired
    private EmailService emailService;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Override
    public MessageResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already registered");
        }

        String verificationToken = UUID.randomUUID().toString();

        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .plan("free")
                .status("UNVERIFIED")
                .roles(new HashSet<>(Collections.singletonList(Role.ROLE_USER)))
                .verificationToken(verificationToken)
                .verificationTokenExpiry(Instant.now().plus(24, ChronoUnit.HOURS))
                .build();

        userRepository.save(user);
        emailService.sendVerificationEmail(user.getEmail(), verificationToken);

        return new MessageResponse("Registration successful! Please check your email to verify your account.");
    }

    @Override
    public MessageResponse verifyAccount(String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new BadRequestException("Invalid verification token"));

        if (user.getVerificationTokenExpiry().isBefore(Instant.now())) {
            throw new BadRequestException("Verification token has expired");
        }

        user.setStatus("VERIFIED");
        user.setVerificationToken(null);
        user.setVerificationTokenExpiry(null);
        userRepository.save(user);

        return new MessageResponse("Account verified successfully! You can now log in.");
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password");
        }

        if (!"VERIFIED".equals(user.getStatus())) {
            throw new UnauthorizedException("Please verify your email address before logging in");
        }

        String accessToken = tokenProvider.generateToken(user.getEmail());

        // Revoke any pre-existing refresh tokens for clean sessions
        refreshTokenRepository.deleteByUserId(user.getId());

        String refreshTokenVal = UUID.randomUUID().toString();
        RefreshToken refreshToken = RefreshToken.builder()
                .token(refreshTokenVal)
                .userId(user.getId())
                .expiryDate(Instant.now().plus(7, ChronoUnit.DAYS))
                .build();
        refreshTokenRepository.save(refreshToken);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshTokenVal)
                .user(userMapper.toResponse(user))
                .build();
    }

    @Override
    public AuthResponse refresh(String refreshTokenVal) {
        RefreshToken refreshToken = refreshTokenRepository.findByToken(refreshTokenVal)
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token"));

        if (refreshToken.isRevoked()) {
            throw new UnauthorizedException("Refresh token has been revoked");
        }

        if (refreshToken.getExpiryDate().isBefore(Instant.now())) {
            refreshTokenRepository.delete(refreshToken);
            throw new UnauthorizedException("Refresh token has expired. Please login again.");
        }

        User user = userRepository.findById(refreshToken.getUserId())
                .orElseThrow(() -> new UnauthorizedException("User not found"));

        // Delete old token (token rotation)
        refreshTokenRepository.delete(refreshToken);

        String newAccessToken = tokenProvider.generateToken(user.getEmail());
        String newRefreshTokenVal = UUID.randomUUID().toString();

        RefreshToken newRefreshToken = RefreshToken.builder()
                .token(newRefreshTokenVal)
                .userId(user.getId())
                .expiryDate(Instant.now().plus(7, ChronoUnit.DAYS))
                .build();
        refreshTokenRepository.save(newRefreshToken);

        return AuthResponse.builder()
                .accessToken(newAccessToken)
                .refreshToken(newRefreshTokenVal)
                .user(userMapper.toResponse(user))
                .build();
    }

    @Override
    public MessageResponse logout(String accessToken, String refreshTokenVal) {
        if (refreshTokenVal != null) {
            refreshTokenRepository.deleteByToken(refreshTokenVal);
        }

        if (accessToken != null) {
            // Blacklist the access token in Redis for its remaining time (default to 15 mins/900000ms safety)
            redisTemplate.opsForValue().set("blacklist:" + accessToken, "true", 900000, TimeUnit.MILLISECONDS);
        }

        return new MessageResponse("Logged out successfully");
    }

    @Override
    public MessageResponse forgotPassword(ForgotPasswordRequest request) {
        userRepository.findByEmail(request.getEmail()).ifPresent(user -> {
            String resetToken = UUID.randomUUID().toString();
            user.setResetToken(resetToken);
            user.setResetTokenExpiry(Instant.now().plus(1, ChronoUnit.HOURS));
            userRepository.save(user);
            emailService.sendPasswordResetEmail(user.getEmail(), resetToken);
        });

        // Always return generic success message to prevent user enumeration
        return new MessageResponse("If the email is registered, we have sent a reset password link.");
    }

    @Override
    public MessageResponse resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByResetToken(request.getToken())
                .orElseThrow(() -> new BadRequestException("Invalid reset token"));

        if (user.getResetTokenExpiry().isBefore(Instant.now())) {
            throw new BadRequestException("Reset token has expired");
        }

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);
        userRepository.save(user);

        return new MessageResponse("Password reset successfully. You can now log in.");
    }

    @Override
    public UserResponse getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));
        return userMapper.toResponse(user);
    }
}
