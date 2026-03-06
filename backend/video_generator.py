import os
from PIL import Image, ImageDraw, ImageFont
import base64
from io import BytesIO

def create_sign_video(gloss_words, output_path="output.mp4"):
    """Create frames as base64 images for frontend to animate"""
    
    # Video settings
    width, height = 640, 480
    
    frames = []
    
    # Create a frame for each word
    for word in gloss_words:
        # Create black background
        img = Image.new('RGB', (width, height), color='#1a1a2e')
        draw = ImageDraw.Draw(img)
        
        # Try to load a font, fallback to default
        try:
            font = ImageFont.truetype("arial.ttf", 100)
        except:
            try:
                font = ImageFont.truetype("C:\\Windows\\Fonts\\arial.ttf", 100)
            except:
                font = ImageFont.load_default()
        
        # Draw the word in white
        text = word.upper()
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        x = (width - text_width) // 2
        y = (height - text_height) // 2
        
        draw.text((x, y), text, fill='white', font=font)
        
        # Convert to base64
        buffered = BytesIO()
        img.save(buffered, format="PNG")
        img_str = base64.b64encode(buffered.getvalue()).decode()
        frames.append(f"data:image/png;base64,{img_str}")
    
    return frames
