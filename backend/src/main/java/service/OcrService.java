package service;

import java.io.File;

import org.springframework.stereotype.Service;

import net.sourceforge.tess4j.Tesseract;

@Service
public class OcrService {

    private static final String TESSDATA_PATH =
            "C:\\Program Files\\Tesseract-OCR\\tessdata";

    public String extractText(String filePath) throws Exception {

        File file = new File(filePath);

        if (!file.exists()) {
            throw new IllegalArgumentException(
                    "File not found: " + filePath
            );
        }

        Tesseract tesseract = new Tesseract();

        tesseract.setDatapath(TESSDATA_PATH);
        tesseract.setLanguage("eng");

        return tesseract.doOCR(file);
    }
}