package service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.enums.DocumentCategory;
import com.documentvault.backend.enums.LockerType;
import com.documentvault.backend.enums.OcrStatus;
import com.documentvault.backend.repository.VaultDocumentRepository;

@Service
public class DocumentService {

    private final VaultDocumentRepository documentRepository;
private final OcrService ocrService;
    @Value("${document.storage.path}")
    private String storagePath;

    @Value("${document.max-file-size:10485760}")
    private long maxFileSize;

    public DocumentService(
        VaultDocumentRepository documentRepository,
        OcrService ocrService) {

    this.documentRepository = documentRepository;
    this.ocrService = ocrService;
}

    // =========================================================
    // UPLOAD DOCUMENT
    // =========================================================

    public VaultDocument uploadDocument(
            MultipartFile file,
            String ownerId,
            String title,
            DocumentCategory category,
            LockerType lockerType,
            String familyId,
            LocalDate issueDate,
            LocalDate expiryDate,
            String notes) throws IOException {

        validateFile(file);
        validateCommonFields(ownerId, category, lockerType);

        Path storageDirectory = Paths.get(storagePath);

        if (!Files.exists(storageDirectory)) {
            Files.createDirectories(storageDirectory);
        }

        String originalFilename = file.getOriginalFilename();

        String extension = "";

        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename
                    .substring(originalFilename.lastIndexOf("."))
                    .toLowerCase();
        }

        String storedFilename = UUID.randomUUID() + extension;

        Path targetPath = storageDirectory.resolve(storedFilename);

        Files.copy(
                file.getInputStream(),
                targetPath,
                StandardCopyOption.REPLACE_EXISTING
        );
        // OCR processing
String ocrText = null;
OcrStatus ocrStatus = OcrStatus.NOT_STARTED;

try {
    ocrStatus = OcrStatus.PROCESSING;

    ocrText = ocrService.extractText(targetPath.toString());

    ocrStatus = OcrStatus.COMPLETED;

} catch (Exception e) {
    e.printStackTrace();
    ocrStatus = OcrStatus.FAILED;
}
        VaultDocument document = VaultDocument.builder()
                .ownerId(ownerId)
                .familyId(familyId)
                .lockerType(lockerType)
                .category(category)
                .title(
                        title == null || title.isBlank()
                                ? originalFilename
                                : title
                )
                .fileName(originalFilename)
                .fileType(file.getContentType())
                .storageRef(targetPath.toString())
                .fileSizeBytes(file.getSize())
                .issueDate(issueDate)
                .expiryDate(expiryDate)
                .ocrText(ocrText)
.ocrStatus(ocrStatus)
                .notes(notes)
                .build();

        return documentRepository.save(document);
    }

    // =========================================================
    // GET DOCUMENTS BY OWNER
    // =========================================================

    public List<VaultDocument> getDocumentsByOwner(String ownerId) {
        return documentRepository.findByOwnerId(ownerId);
    }

    // =========================================================
    // GET DOCUMENT BY ID
    // =========================================================

    public Optional<VaultDocument> getDocumentById(String id) {
        return documentRepository.findById(id);
    }

    // =========================================================
    // UPDATE DOCUMENT DETAILS
    // =========================================================

    public VaultDocument updateDocument(
            String id,
            String ownerId,
            String title,
            DocumentCategory category,
            LockerType lockerType,
            String familyId,
            LocalDate issueDate,
            LocalDate expiryDate,
            String notes) {

        VaultDocument document = documentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Document not found"));

        // Make sure the document belongs to this owner
        if (!document.getOwnerId().equals(ownerId)) {
            throw new IllegalArgumentException(
                    "You are not allowed to update this document"
            );
        }

        if (title != null && !title.isBlank()) {
            document.setTitle(title);
        }

        if (category != null) {
            document.setCategory(category);
        }

        if (lockerType != null) {
            document.setLockerType(lockerType);
        }

        if (familyId != null) {
            document.setFamilyId(familyId);
        }

        if (issueDate != null) {
            document.setIssueDate(issueDate);
        }

        if (expiryDate != null) {
            document.setExpiryDate(expiryDate);
        }

        if (notes != null) {
            document.setNotes(notes);
        }

        document.setUpdatedAt(java.time.LocalDateTime.now());

        return documentRepository.save(document);
    }

    // =========================================================
    // REPLACE DOCUMENT FILE
    // =========================================================

    public VaultDocument replaceDocumentFile(
            String id,
            String ownerId,
            MultipartFile file) throws IOException {

        validateFile(file);

        VaultDocument document = documentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Document not found"));

        if (!document.getOwnerId().equals(ownerId)) {
            throw new IllegalArgumentException(
                    "You are not allowed to update this document"
            );
        }

        Path storageDirectory = Paths.get(storagePath);

        if (!Files.exists(storageDirectory)) {
            Files.createDirectories(storageDirectory);
        }

        // Delete old physical file
        if (document.getStorageRef() != null) {
            Path oldPath = Paths.get(document.getStorageRef());

            if (Files.exists(oldPath)) {
                Files.delete(oldPath);
            }
        }

        String originalFilename = file.getOriginalFilename();

        String extension = "";

        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename
                    .substring(originalFilename.lastIndexOf("."))
                    .toLowerCase();
        }

        String storedFilename = UUID.randomUUID() + extension;

        Path targetPath = storageDirectory.resolve(storedFilename);

        Files.copy(
                file.getInputStream(),
                targetPath,
                StandardCopyOption.REPLACE_EXISTING
        );

        document.setFileName(originalFilename);
        document.setFileType(file.getContentType());
        document.setStorageRef(targetPath.toString());
        document.setFileSizeBytes(file.getSize());
        document.setOcrStatus(OcrStatus.NOT_STARTED);
        document.setUpdatedAt(java.time.LocalDateTime.now());

        return documentRepository.save(document);
    }

    // =========================================================
    // DELETE DOCUMENT
    // =========================================================

    public void deleteDocument(String id, String ownerId) throws IOException {

        VaultDocument document = documentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Document not found"));

        if (!document.getOwnerId().equals(ownerId)) {
            throw new IllegalArgumentException(
                    "You are not allowed to delete this document"
            );
        }

        // Delete physical file
        if (document.getStorageRef() != null) {

            Path filePath = Paths.get(document.getStorageRef());

            if (Files.exists(filePath)) {
                Files.delete(filePath);
            }
        }

        // Delete MongoDB metadata
        documentRepository.deleteById(id);
    }

    // =========================================================
    // DOWNLOAD / READ FILE
    // =========================================================

    public Resource getDocumentFile(String id, String ownerId) {

        VaultDocument document = documentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Document not found"));

        if (!document.getOwnerId().equals(ownerId)) {
            throw new IllegalArgumentException(
                    "You are not allowed to access this document"
            );
        }

        Path filePath = Paths.get(document.getStorageRef());

        if (!Files.exists(filePath)) {
            throw new IllegalArgumentException(
                    "Document file not found"
            );
        }

        return new FileSystemResource(filePath);
    }

    // =========================================================
    // VALIDATION
    // =========================================================

    private void validateFile(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is required");
        }

        if (file.getSize() > maxFileSize) {
            throw new IllegalArgumentException(
                    "File size exceeds the maximum allowed size of 10 MB"
            );
        }

        String contentType = file.getContentType();

        if (!isAllowedFileType(contentType)) {
            throw new IllegalArgumentException(
                    "Unsupported file type. Allowed types: PDF, JPG, JPEG, PNG"
            );
        }
    }

    private void validateCommonFields(
            String ownerId,
            DocumentCategory category,
            LockerType lockerType) {

        if (ownerId == null || ownerId.isBlank()) {
            throw new IllegalArgumentException("Owner ID is required");
        }

        if (category == null) {
            throw new IllegalArgumentException(
                    "Document category is required"
            );
        }

        if (lockerType == null) {
            throw new IllegalArgumentException(
                    "Locker type is required"
            );
        }
    }

    private boolean isAllowedFileType(String contentType) {

        return "application/pdf".equalsIgnoreCase(contentType)
                || "image/jpeg".equalsIgnoreCase(contentType)
                || "image/jpg".equalsIgnoreCase(contentType)
                || "image/png".equalsIgnoreCase(contentType);
    }
}