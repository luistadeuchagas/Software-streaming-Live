"""Gera build/icon.png e build/icon.ico (botão play verde sobre preto).

O ícone é gerado na hora da build porque arquivos binários não são
versionados neste repositório. Roda com Pillow: pip install pillow.
"""
import os
from PIL import Image, ImageDraw

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BASE, "build")
os.makedirs(OUT, exist_ok=True)

SIZE = 512
img = Image.new("RGB", (SIZE, SIZE), (0, 0, 0))
d = ImageDraw.Draw(img)

# Anel verde neon ao redor
d.ellipse([28, 28, SIZE - 28, SIZE - 28], outline=(34, 224, 122), width=14)

# Triângulo de play (transmissão ao vivo)
d.polygon([(196, 146), (196, 366), (386, 256)], fill=(34, 224, 122))

# Ponto vermelho de "ao vivo" no canto superior direito
d.ellipse([392, 84, 448, 140], fill=(235, 45, 60))

png_path = os.path.join(OUT, "icon.png")
ico_path = os.path.join(OUT, "icon.ico")
img.save(png_path, "PNG")
img.save(ico_path, "ICO", sizes=[(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)])
print("icon.png e icon.ico gerados em", OUT)
