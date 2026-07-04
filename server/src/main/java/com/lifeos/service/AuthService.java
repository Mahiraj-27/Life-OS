package com.lifeos.service;

import com.lifeos.dto.*;

public interface AuthService {
    MessageResponse register(RegisterRequest request);
    MessageResponse verifyAccount(String token);
    AuthResponse login(LoginRequest request);
    AuthResponse refresh(String refreshToken);
    MessageResponse logout(String accessToken, String refreshToken);
    MessageResponse forgotPassword(ForgotPasswordRequest request);
    MessageResponse resetPassword(ResetPasswordRequest request);
    UserResponse getProfile(String email);
}

