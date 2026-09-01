package service;

import java.io.File;
import java.util.Map;

import org.springframework.core.io.FileSystemResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

@Service
public class OcrService {

    private final RestTemplate restTemplate = new RestTemplate();

    private static final String OCR_URL = "http://localhost:5001/ocr";

    public String extractText(String filePath) throws Exception {

        File file = new File(filePath);

        if (!file.exists()) {
            throw new IllegalArgumentException(
                    "File not found: " + filePath
            );
        }

        FileSystemResource resource = new FileSystemResource(file);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", resource);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        HttpEntity<MultiValueMap<String, Object>> request =
                new HttpEntity<>(body, headers);

        Map<String, Object> response =
                restTemplate.postForObject(
                        OCR_URL,
                        request,
                        Map.class
                );

        if (response == null) {
            throw new Exception("No response from EasyOCR service");
        }

        Object text = response.get("text");

        if (text == null) {
            throw new Exception(
                    "OCR failed: " + response.get("error")
            );
        }

        return text.toString();
    }
}