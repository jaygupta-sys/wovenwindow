import math
from PIL import Image, ImageFilter

input_path = r'C:/Users/jaygu/.gemini/antigravity/brain/6d1b8535-6b21-4f59-8239-7b1efee214d4/.user_uploaded/media_1794669038896_cb82cb06.jpg'
img = Image.open(input_path).convert('RGB')

# Upscale 4x with Lanczos for smooth high-resolution rendering
scale = 4
width, height = img.width * scale, img.height * scale
img_large = img.resize((width, height), Image.Resampling.LANCZOS)

# Sample background color
bg_r, bg_g, bg_b = 254, 249, 219

# Create RGBA images
logo_orig = Image.new('RGBA', (width, height), (0, 0, 0, 0))
logo_white = Image.new('RGBA', (width, height), (0, 0, 0, 0))

pixels = img_large.load()
pix_orig = logo_orig.load()
pix_white = logo_white.load()

low_th = 10.0
high_th = 40.0

for y in range(height):
    for x in range(width):
        r, g, b = pixels[x, y]
        # Euclidean distance in color space
        dist = math.sqrt((r - bg_r)**2 + (g - bg_g)**2 + (b - bg_b)**2)
        
        if dist <= low_th:
            alpha = 0
        elif dist >= high_th:
            alpha = 255
        else:
            alpha = int(255 * (dist - low_th) / (high_th - low_th))
        
        if alpha > 0:
            # Original colored logo
            pix_orig[x, y] = (r, g, b, alpha)
            
            # White/Champagne version for dark headers & videos
            # Darker pixels (the script "Woven Windows" and "Home Furnishing") become pure crisp white
            # Lighter pixels (the background "WW" monogram) become warm champagne gold
            brightness = (r + g + b) / 3.0
            darkness = max(0.0, min(1.0, (235.0 - brightness) / 90.0))
            
            # Interpolate:
            # Monogram: warm soft champagne (236, 213, 189)
            # Script text: crisp white (255, 255, 255)
            wr = int(236 + (255 - 236) * darkness)
            wg = int(213 + (255 - 213) * darkness)
            wb = int(189 + (255 - 189) * darkness)
            
            # Make sure script has strong presence
            if darkness > 0.4:
                alpha_boost = min(255, int(alpha * 1.15))
            else:
                alpha_boost = alpha
                
            pix_white[x, y] = (wr, wg, wb, alpha_boost)

# Smooth edges slightly
mask = logo_white.split()[3].filter(ImageFilter.SMOOTH_MORE)
logo_white.putalpha(mask)

mask_orig = logo_orig.split()[3].filter(ImageFilter.SMOOTH_MORE)
logo_orig.putalpha(mask_orig)

# Save logos
logo_orig.save(r'c:\Users\jaygu\Desktop\woven window\public\logo-transparent.png')
logo_white.save(r'c:\Users\jaygu\Desktop\woven window\public\logo-white.png')
logo_white.save(r'c:\Users\jaygu\Desktop\woven window\public\logo.png')

print("Logos processed and saved successfully without numpy!")
