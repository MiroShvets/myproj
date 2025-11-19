import sys
from pdf2image import convert_from_path
from PIL import Image
import os

pdf_path = '/app/fairytale.pdf'
output_folder = '/app/frontend/public/images/fairytale'

# Create output folder if it doesn't exist
os.makedirs(output_folder, exist_ok=True)

try:
    # Convert PDF pages to images
    pages = convert_from_path(pdf_path, dpi=200)
    
    print(f"Extracted {len(pages)} pages")
    
    for i, page in enumerate(pages):
        # Save each page as an image
        output_path = f"{output_folder}/page_{i+1}.jpg"
        page.save(output_path, 'JPEG', quality=85, optimize=True)
        print(f"Saved: {output_path}")
    
    print("Image extraction completed successfully!")
    
except Exception as e:
    print(f"Error extracting images: {str(e)}")
    sys.exit(1)
