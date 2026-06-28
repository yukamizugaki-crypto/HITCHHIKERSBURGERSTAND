from PIL import Image
import numpy as np

img = Image.open("img/ロゴ(黒いところは透過).jpg").convert("RGBA")
data = np.array(img)

r, g, b, a = data[:,:,0], data[:,:,1], data[:,:,2], data[:,:,3]
# 黒に近いピクセルを透明化（R,G,B がすべて40以下）
mask = (r < 40) & (g < 40) & (b < 40)
data[:,:,3] = np.where(mask, 0, 255)

result = Image.fromarray(data)
result.save("img/logo.png")
print("Done: logo.png")
