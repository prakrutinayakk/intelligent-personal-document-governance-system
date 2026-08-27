package controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.enums.DocumentCategory;
import com.documentvault.backend.enums.LockerType;

import service.DocumentService;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService documentService) {
        this.documentService = documentService;
    }

    // =========================================================
    // UPLOAD
    // =========================================================

    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam("ownerId") String ownerId,
            @RequestParam("title") String title,
            @RequestParam("category") DocumentCategory category,
            @RequestParam("lockerType") LockerType lockerType,
            @RequestParam(value = "familyId", required = false) String familyId,
            @RequestParam(value = "issueDate", required = false) String issueDate,
            @RequestParam(value = "expiryDate", required = false) String expiryDate,
            @RequestParam(value = "notes", required = false) String notes) {

        try {

            LocalDate issue = issueDate == null || issueDate.isBlank()
                    ? null
                    : LocalDate.parse(issueDate);

            LocalDate expiry = expiryDate == null || expiryDate.isBlank()
                    ? null
                    : LocalDate.parse(expiryDate);

            VaultDocument document = documentService.uploadDocument(
                    file,
                    ownerId,
                    title,
                    category,
                    lockerType,
                    familyId,
                    issue,
                    expiry,
                    notes
            );

            return ResponseEntity.ok(document);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body("Document upload failed");
        }
    }

    // =========================================================
    // GET ALL DOCUMENTS OF OWNER
    // =========================================================

    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<?> getDocumentsByOwner(
            @PathVariable String ownerId) {

        try {

            List<VaultDocument> documents =
                    documentService.getDocumentsByOwner(ownerId);

            return ResponseEntity.ok(documents);

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body("Failed to fetch documents");
        }
    }

    // =========================================================
    // GET DOCUMENT BY ID
    // =========================================================

    @GetMapping("/{id}")
    public ResponseEntity<?> getDocumentById(
            @PathVariable String id) {

        return documentService.getDocumentById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() ->
                        ResponseEntity.notFound().build());
    }

    // =========================================================
    // UPDATE DOCUMENT DETAILS
    // =========================================================

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDocument(
            @PathVariable String id,
            @RequestParam("ownerId") String ownerId,
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "category", required = false) DocumentCategory category,
            @RequestParam(value = "lockerType", required = false) LockerType lockerType,
            @RequestParam(value = "familyId", required = false) String familyId,
            @RequestParam(value = "issueDate", required = false) String issueDate,
            @RequestParam(value = "expiryDate", required = false) String expiryDate,
            @RequestParam(value = "notes", required = false) String notes) {

        try {

            LocalDate issue = issueDate == null || issueDate.isBlank()
                    ? null
                    : LocalDate.parse(issueDate);

            LocalDate expiry = expiryDate == null || expiryDate.isBlank()
                    ? null
                    : LocalDate.parse(expiryDate);

            VaultDocument document =
                    documentService.updateDocument(
                            id,
                            ownerId,
                            title,
                            category,
                            lockerType,
                            familyId,
                            issue,
                            expiry,
                            notes
                    );

            return ResponseEntity.ok(document);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body("Document update failed");
        }
    }

    // =========================================================
    // REPLACE FILE
    // =========================================================

    @PutMapping("/{id}/file")
    public ResponseEntity<?> replaceDocumentFile(
            @PathVariable String id,
            @RequestParam("ownerId") String ownerId,
            @RequestParam("file") MultipartFile file) {

        try {

            VaultDocument document =
                    documentService.replaceDocumentFile(
                            id,
                            ownerId,
                            file
                    );

            return ResponseEntity.ok(document);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body("File replacement failed");
        }
    }

    // =========================================================
    // DOWNLOAD FILE
    // =========================================================

    @GetMapping("/{id}/download")
    public ResponseEntity<?> downloadDocument(
            @PathVariable String id,
            @RequestParam("ownerId") String ownerId) {

        try {

            VaultDocument document =
                    documentService.getDocumentById(id)
                            .orElseThrow(() ->
                                    new IllegalArgumentException(
                                            "Document not found"
                                    ));

            Resource resource =
                    documentService.getDocumentFile(id, ownerId);

            return ResponseEntity.ok()
                    .header(
                            HttpHeaders.CONTENT_DISPOSITION,
                            "attachment; filename=\"" +
                                    document.getFileName() +
                                    "\""
                    )
                    .header(
                            HttpHeaders.CONTENT_TYPE,
                            document.getFileType()
                    )
                    .body(resource);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body("Document download failed");
        }
    }

    // =========================================================
    // DELETE DOCUMENT
    // =========================================================

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDocument(
            @PathVariable String id,
            @RequestParam("ownerId") String ownerId) {

        try {

            documentService.deleteDocument(id, ownerId);

            return ResponseEntity.ok(
                    "Document deleted successfully"
            );

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body("Document deletion failed");
        }
    }
}