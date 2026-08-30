import os
import shutil
from PIL import Image

src_img = r"C:\Users\admin\.gemini\antigravity\brain\ccc4481d-1137-41e8-a971-70d160a656e6\hariharan_hero_full_1787933519443.jpg"
out_dir = r"C:\Users\admin\.gemini\antigravity\scratch\hariharan-portfolio\public\assets\images"
os.makedirs(out_dir, exist_ok=True)

# Copy full walking hero image
hero_out = os.path.join(out_dir, "hariharan_hero.png")
hero_jpg = os.path.join(out_dir, "hariharan_hero_walking.jpg")
avatar_out = os.path.join(out_dir, "hariharan_avatar.png")

print(f"Loading {src_img}")
img = Image.open(src_img)

# Save high quality PNG and JPG
img.save(hero_out, "PNG", quality=95)
img.save(hero_jpg, "JPEG", quality=95)
print(f"Saved {hero_out} and {hero_jpg}")

# Crop avatar focused on upper body / face
w, h = img.size
face_crop = img.crop((int(w * 0.28), int(h * 0.10), int(w * 0.72), int(h * 0.45)))
face_crop = face_crop.resize((450, 450), Image.LANCZOS)
face_crop.save(avatar_out, "PNG", quality=95)
print(f"Saved {avatar_out}")

print("Assets ready!")
