from PIL import Image, ImageEnhance, ImageFilter

input_path = r'C:/Users/jaygu/.gemini/antigravity/brain/6d1b8535-6b21-4f59-8239-7b1efee214d4/.user_uploaded/media_1794823803550_3d73816e.jpg'
output_path = r'c:\Users\jaygu\Desktop\woven window\public\reel-jalandhar-sheers.jpg'

img = Image.open(input_path).convert('RGB')

# 1. 2x Lanczos Super-Sampling
upscaled = img.resize((img.width * 2, img.height * 2), Image.Resampling.LANCZOS)

# 2. Color & Warmth Balance
enh_color = ImageEnhance.Color(upscaled)
img_color = enh_color.enhance(1.15)

# 3. Contrast Curve (makes the cove lighting & sheer transparency look rich and architectural)
enh_contrast = ImageEnhance.Contrast(img_color)
img_contrast = enh_contrast.enhance(1.20)

# 4. Subtle Brightness
enh_bright = ImageEnhance.Brightness(img_contrast)
img_bright = enh_bright.enhance(1.03)

# 5. Advanced Unsharp Mask for sheer weave definition and crisp typography
img_sharp = img_bright.filter(ImageFilter.UnsharpMask(radius=2.5, percent=140, threshold=2))
img_final = img_sharp.filter(ImageFilter.DETAIL)

img_final.save(output_path, 'JPEG', quality=95, subsampling=0)
print(f"Third reel image enhanced and saved to {output_path} (Size: {img_final.size})")
