package com.documentvault.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendOtpEmail(String email, String otp, String purpose) {

        String subject;
        String message;

        if ("EMAIL_VERIFICATION".equals(purpose)) {

            subject = "Document Vault - Email Verification OTP";

            message = "Hello,\n\n"
                    + "Your Document Vault email verification OTP is: "
                    + otp
                    + "\n\n"
                    + "This OTP is valid for 5 minutes.\n\n"
                    + "If you did not request this OTP, please ignore this email.\n\n"
                    + "Regards,\n"
                    + "Document Vault Team";

        } else if ("PASSWORD_RESET".equals(purpose)) {

            subject = "Document Vault - Password Reset OTP";

            message = "Hello,\n\n"
                    + "Your Document Vault password reset OTP is: "
                    + otp
                    + "\n\n"
                    + "This OTP is valid for 5 minutes.\n\n"
                    + "If you did not request a password reset, please ignore this email.\n\n"
                    + "Regards,\n"
                    + "Document Vault Team";

        } else {

            subject = "Document Vault - OTP";

            message = "Your Document Vault OTP is: "
                    + otp
                    + "\n\n"
                    + "This OTP is valid for 5 minutes.";
        }

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(email);
        mail.setSubject(subject);
        mail.setText(message);

        mailSender.send(mail);
    }
}