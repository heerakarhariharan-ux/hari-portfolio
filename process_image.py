import os
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance

input_path = r"C:\Users\admin\.gemini\antigravity\brain\ccc4481d-1137-41e8-a971-70d160a656e6\.user_uploaded\media_1787931562706.jpg"
output_dir = r"C:\Users\admin\.gemini\antigravity\scratch\hariharan-portfolio\public\assets\images"
os.makedirs(output_dir, exist_ok=True)

hero_out = os.path.join(output_dir, "hariharan_hero.png")
avatar_out = os.path.join(output_dir, "hariharan_avatar.png")

print(f"Reading input image: {input_path}")
img = Image.open(input_path).convert("RGBA")
w, h = img.size

# Rotate slightly to straighten body posture as requested
straightened = img.rotate(2.0, resample=Image.BICUBIC, expand=True)

try:
    from rembg import remove
    print("Using rembg for background removal...")
    no_bg = remove(straightened)
except Exception as e:
    print(f"rembg fallback: {e}")
    # Intelligent segmentation
    img_np = np.array(straightened)
    r = img_np[:, :, 0].astype(float)
    g = img_np[:, :, 1].astype(float)
    b = img_np[:, :, 2].astype(float)
    y_coords, x_coords = np.mgrid[0:img_np.shape[0], 0:img_np.shape[1]]
    center_x = img_np.shape[1] * 0.51
    center_y = img_np.shape[0] * 0.48
    
    # Subject bounds
    dist_x = np.abs(x_coords - center_x) / (img_np.shape[1] * 0.40)
    dist_y = np.abs(y_coords - center_y) / (img_np.shape[0] * 0.52)
    
    is_subject = (dist_x < 1.0) & (dist_y < 1.0) & ((r > 80) | (g > 60) | (y_coords > img_np.shape[0] * 0.35))
    alpha = np.zeros(img_np.shape[:2], dtype=np.uint8)
    alpha[is_subject] = 255
    mask = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(4))
    no_bg = straightened.copy()
    no_bg.putalpha(mask)

enhancer = ImageEnhance.Contrast(no_bg)
enhanced = enhancer.enhance(1.1)
enhanced.save(hero_out, "PNG")

# Create avatar
face_crop = enhanced.crop((int(enhanced.width * 0.25), int(enhanced.height * 0.12), int(enhanced.width * 0.75), int(enhanced.height * 0.62)))
face_crop = face_crop.resize((400, 400), Image.LANCZOS)
face_crop.save(avatar_out, "PNG")

raw_out = os.path.join(output_dir, "hariharan_raw.jpg")
img.convert("RGB").save(raw_out, "JPEG", quality=95)
print("Done!")
