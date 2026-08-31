from flask import Flask, request, jsonify
import easyocr
import os
import tempfile
from pdf2image import convert_from_path

app = Flask(__name__)

reader = easyocr.Reader(['en'], gpu=False)

POPPLER_PATH = r"C:\Users\HP\AppData\Local\Microsoft\WinGet\Packages\oschwartz10612.Poppler_Microsoft.Winget.Source_8wekyb3d8bbwe\poppler-25.07.0\Library\bin"


@app.route('/ocr', methods=['POST'])
def perform_ocr():

    if 'file' not in request.files:
        return jsonify({
            "error": "No file provided",
            "status": "FAILED"
        }), 400

    file = request.files['file']

    if file.filename == '':
        return jsonify({
            "error": "No filename provided",
            "status": "FAILED"
        }), 400

    temp_path = None
    image_paths = []

    try:

        # Save uploaded file temporarily
        suffix = os.path.splitext(file.filename)[1].lower()

        with tempfile.NamedTemporaryFile(
                delete=False,
                suffix=suffix
        ) as temp_file:

            file.save(temp_file.name)
            temp_path = temp_file.name

        all_text = []

        # =====================================================
        # PDF
        # =====================================================

        if suffix == ".pdf":

            images = convert_from_path(
                temp_path,
                dpi=200,
                poppler_path=POPPLER_PATH
            )

            for index, image in enumerate(images):

                image_path = os.path.join(
                    tempfile.gettempdir(),
                    f"ocr_page_{index}.png"
                )

                image.save(image_path, "PNG")
                image_paths.append(image_path)

                result = reader.readtext(
                    image_path,
                    detail=0
                )

                if result:
                    all_text.extend(result)

        # =====================================================
        # IMAGE
        # =====================================================

        else:

            result = reader.readtext(
                temp_path,
                detail=0
            )

            if result:
                all_text.extend(result)

        text = "\n".join(all_text)

        return jsonify({
            "text": text,
            "status": "COMPLETED"
        })

    except Exception as e:

        print("OCR ERROR:", str(e))

        return jsonify({
            "error": str(e),
            "status": "FAILED"
        }), 500

    finally:

        # Delete temporary uploaded file
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

        # Delete generated PDF page images
        for image_path in image_paths:
            if os.path.exists(image_path):
                os.remove(image_path)


if __name__ == '__main__':
    app.run(
        host='0.0.0.0',
        port=5001
    )