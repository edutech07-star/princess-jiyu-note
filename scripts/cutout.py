"""검은 배경 별 캐릭터 누끼따기: 배경(near-black)을 투명 처리하고 여백을 잘라낸다."""
from PIL import Image
import sys

src = sys.argv[1]
dst = sys.argv[2]

img = Image.open(src).convert("RGBA")
px = img.load()
w, h = img.size

# 밝기 임계값: 아래는 배경(투명), 위는 피사체(불투명). 사이는 부드럽게.
LO, HI = 28, 70

for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        lum = max(r, g, b)  # 밝은 채널 기준 — 어두운 배경만 제거
        if lum <= LO:
            px[x, y] = (r, g, b, 0)
        elif lum < HI:
            alpha = int((lum - LO) / (HI - LO) * 255)
            px[x, y] = (r, g, b, alpha)
        # else: 그대로 불투명 유지

# 투명 여백 자동 크롭
bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)

img.save(dst)
print(f"saved {dst} size={img.size}")
