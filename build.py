"""Сборка: иконки (сине-жёлтый круг с белой «₴»-полосой, чистый Python) + zip для AMO/Edge.
Запуск из корня: python3 projects/nbu-rate-ext/build.py → projects/nbu-rate-ext/dist/nbu-rate-<ver>.zip"""
import json, os, struct, zlib, zipfile

HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, "src")


def png(path, n, ss=4):
    rows = []
    for y in range(n):
        row = bytearray([0])
        for x in range(n):
            r = g = b = a = 0
            for sy in range(ss):
                for sx in range(ss):
                    u, v = (x + (sx + .5) / ss) / n, (y + (sy + .5) / ss) / n
                    if (u - .5) ** 2 + (v - .5) ** 2 > .25: continue
                    c = (0, 87, 183) if v < .5 else (255, 215, 0)
                    # две белые горизонтальные черты, как у знака гривны
                    if .26 < u < .74 and (abs(v - .40) < .045 or abs(v - .60) < .045): c = (255, 255, 255)
                    r += c[0]; g += c[1]; b += c[2]; a += 1
            k = ss * ss
            row += bytes([r // a, g // a, b // a, 255 * a // k]) if a else bytes(4)
        rows.append(bytes(row))
    ch = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    open(path, "wb").write(b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", n, n, 8, 6, 0, 0, 0))
                           + ch(b"IDAT", zlib.compress(b"".join(rows), 9)) + ch(b"IEND", b""))


os.makedirs(os.path.join(SRC, "icons"), exist_ok=True)
for n in (16, 32, 48, 128):
    png(os.path.join(SRC, "icons", f"{n}.png"), n)
ver = json.load(open(os.path.join(SRC, "manifest.json")))["version"]
os.makedirs(os.path.join(HERE, "dist"), exist_ok=True)
out = os.path.join(HERE, "dist", f"nbu-rate-{ver}.zip")
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(SRC):
        for f in sorted(files):
            p = os.path.join(root, f); z.write(p, os.path.relpath(p, SRC))
print(out, os.path.getsize(out), "bytes")
