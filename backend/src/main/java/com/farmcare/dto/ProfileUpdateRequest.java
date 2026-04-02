package com.farmcare.dto;

import lombok.Data;

@Data
public class ProfileUpdateRequest {
    private String name;
    private String currentPassword;
    private String newPassword;
}
