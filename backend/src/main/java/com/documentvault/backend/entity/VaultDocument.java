package com.documentvault.backend.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import com.documentvault.backend.enums.DocumentCategory;
import com.documentvault.backend.enums.LockerType;
import com.documentvault.backend.enums.OcrStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "documents")
public class VaultDocument {

    @Id
    private String id;

    @Indexed
    private String ownerId;

    @Indexed
    private String familyId;

    @Indexed
    private LockerType lockerType;

    @Indexed
    private DocumentCategory category;

    private String title;

    private String fileName;

    private String fileType;

    private String storageRef;

    private Long fileSizeBytes;

    private LocalDate issueDate;

    @Indexed
    private LocalDate expiryDate;

    private String ocrText;

    @Builder.Default
    private OcrStatus ocrStatus = OcrStatus.NOT_STARTED;

    private String notes;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

}


