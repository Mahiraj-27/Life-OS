package com.lifeos.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailServiceImpl.class);

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${spring.mail.username:no-reply@lifeos.dev}")
    private String fromEmail;

    @Value("${server.port:8080}")
    private String serverPort;

    @Override
    public void sendVerificationEmail(String toEmail, String token) {
        String verificationLink = "http://localhost:" + serverPort + "/api/v1/auth/verify?token=" + token;
        String subject = "Verify your LifeOS Account";
        String message = "Welcome to LifeOS! Please click the link below to verify your account:\n\n" + verificationLink;

        logger.info("Sending verification email to: {} with link: {}", toEmail, verificationLink);

        sendMail(toEmail, subject, message);
    }

    @Override
    public void sendPasswordResetEmail(String toEmail, String token) {
        String resetLink = "http://localhost:5173/reset-password?token=" + token;
        String subject = "Reset your LifeOS Password";
        String message = "We received a request to reset your password. Please click the link below to verify and reset it:\n\n" + resetLink;

        logger.info("Sending password reset email to: {} with link: {}", toEmail, resetLink);

        sendMail(toEmail, subject, message);
    }

    private void sendMail(String toEmail, String subject, String messageText) {
        if (mailSender == null) {
            logger.warn("JavaMailSender not configured. Email logged to console: \nTo: {}\nSubject: {}\nMessage: {}", toEmail, subject, messageText);
            return;
        }

        try {
            SimpleMailMessage mailMessage = new SimpleMailMessage();
            mailMessage.setFrom(fromEmail);
            mailMessage.setTo(toEmail);
            mailMessage.setSubject(subject);
            mailMessage.setText(messageText);
            mailSender.send(mailMessage);
            logger.info("Email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            logger.error("Failed to send email to: {}. Error: {}", toEmail, e.getMessage());
        }
    }
}
