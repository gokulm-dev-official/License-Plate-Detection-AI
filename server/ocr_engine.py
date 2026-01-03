import easyocr
import cv2
import sys
import re
import json

def detect_plate(image_path):
    try:
        # Initialize the reader (English)
        reader = easyocr.Reader(['en'], gpu=False) # Set gpu=True if you have a GPU
        
        # Read the image
        results = reader.readtext(image_path)
        
        candidates = []
        for (bbox, text, prob) in results:
            # Clean text: Uppercase and alphanumeric only
            clean_text = re.sub(r'[^A-Z0-9]', '', text.upper())
            
            # Basic validation for a license plate string
            # Length usually between 4 and 12
            if 4 <= len(clean_text) <= 12:
                # Often plates have both letters and numbers
                has_alpha = any(c.isalpha() for c in clean_text)
                has_digit = any(c.isdigit() for c in clean_text)
                
                weight = prob
                if has_alpha and has_digit:
                    weight += 0.5 # Boost mixed patterns
                
                candidates.append({
                    "text": clean_text,
                    "confidence": weight
                })
        
        if not candidates:
            return ""
            
        # Sort by confidence/weight
        candidates.sort(key=lambda x: x['confidence'], reverse=True)
        return candidates[0]['text']

    except Exception as e:
        return str(e)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("")
        sys.exit(1)
        
    image_path = sys.argv[1]
    plate = detect_plate(image_path)
    print(plate)
