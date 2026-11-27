import io
import shutil
import logging
from typing import Dict, Any, Optional
from PIL import Image

logger = logging.getLogger(__name__)


class OcrService:
    """Backend OCR service using system Tesseract if available."""

    def __init__(self):
        self.tesseract_cmd = shutil.which("tesseract")

    def is_available(self) -> bool:
        """Check if system tesseract executable is installed on host."""
        return self.tesseract_cmd is not None

    def extract_text(self, image_bytes: bytes) -> Dict[str, Any]:
        """Perform OCR on an image byte array.
        
        Returns explicit error when Tesseract is not available, never fake results.
        """
        if not self.is_available():
            return {
                "success": False,
                "text": "",
                "error": "Tesseract OCR binary is not installed on this server. Please use client-side in-browser OCR (Tesseract.js).",
                "available": False
            }

        try:
            import pytesseract
            img = Image.open(io.BytesIO(image_bytes))
            # Convert to RGB if needed
            if img.mode not in ("RGB", "L"):
                img = img.convert("RGB")
            extracted = pytesseract.image_to_string(img)
            return {
                "success": True,
                "text": extracted.strip(),
                "error": None,
                "available": True
            }
        except Exception as e:
            logger.error("OCR extraction failed: %s", str(e))
            return {
                "success": False,
                "text": "",
                "error": f"OCR processing failed: {str(e)}",
                "available": True
            }
