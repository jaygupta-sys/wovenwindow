import os
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

input_path = r'C:/Users/jaygu/.gemini/antigravity/brain/6d1b8535-6b21-4f59-8239-7b1efee214d4/.user_uploaded/media_1794822847690_c18ea59f.jpg'
output_path = r'c:\Users\jaygu\Desktop\woven window\public\reel-jalandhar-enhanced.jpg'
output_standard = r'c:\Users\jaygu\Desktop\woven window\public\reel-jalandhar.jpg'

img = Image.open(input_path).convert('RGB')

# 1. 2x Lanczos Super-Sampling for ultra-sharp rendering
upscaled = img.resize((img.width * 2, img.height * 2), Image.Resampling.LANCZOS)

# 2. Color & Warmth Balance
enh_color = ImageEnhance.Color(upscaled)
img_color = enh_color.enhance(1.15)

# 3. Contrast Curve (makes the drapery pleats & light-through-sheer much deeper and richer)
enh_contrast = ImageEnhance.Contrast(img_color)
img_contrast = enh_contrast.enhance(1.18)

# 4. Subtle Brightness adjustment to clarify shadow details in the ceiling and folds
enh_bright = ImageEnhance.Brightness(img_contrast)
img_bright = enh_bright.enhance(1.04)

# 5. Advanced Unsharp Mask for crisp linen texture and text definition
img_sharp = img_bright.filter(ImageFilter.UnsharpMask(radius=2.5, percent=140, threshold=2))

# 6. Detail filter
img_final = img_sharp.filter(ImageFilter.DETAIL)

# Save with maximum JPEG quality
img_final.save(output_path, 'JPEG', quality=95, subsampling=0)
img_final.save(output_standard, 'JPEG', quality=95, subsampling=0)

print(f"Enhanced image saved successfully! Size: {img_final.size}")
