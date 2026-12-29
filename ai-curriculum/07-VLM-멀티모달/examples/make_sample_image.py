"""모듈 7 연습용 이미지 생성. 개인정보 없는 가상 점검표."""
from pathlib import Path
from PIL import Image, ImageDraw

path = Path(__file__).parent / "sample.jpg"
image = Image.new("RGB", (640, 360), "white")
draw = ImageDraw.Draw(image)
draw.rectangle((20, 20, 620, 340), outline="black", width=3)
draw.text((40, 50), "INSPECTION SHEET", fill="black")
draw.text((40, 110), "Product: SENSOR-A1", fill="black")
draw.text((40, 160), "Result: FAIL", fill="black")
draw.text((40, 210), "Defect count: 2", fill="black")
draw.text((40, 260), "Line: 1", fill="black")
image.save(path, quality=90)
print("생성:", path)
