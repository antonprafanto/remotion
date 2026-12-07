# Lacak 4 sudut layar HP putih-polos di footage (stok "phone mockup") supaya tampilan UI rekaan
# bisa ditempel mengikuti gerak tangan secara mulus di Remotion.
#
# Prasyarat Python (opsional): pip install opencv-python numpy
# Pakai:
#   python -P scripts/lacak-layar-hp.py public/footage/<slug>/hp.mp4 src/videos/<slug>/layar-hp.json
#
# Syarat footage: sudah 9:16 1080x1920 30 fps dan tidak ada jari yang melintas menutupi layar putih.
import json
import sys

if len(sys.argv) < 3:
    raise SystemExit('Pakai: python -P scripts/lacak-layar-hp.py <footage-1080x1920.mp4> <output.json>')

import cv2
import numpy as np

src, out = sys.argv[1], sys.argv[2]


def fit(points):
    pts = np.array(points, dtype=np.float32)
    for _ in range(3):
        vx, vy, x0, y0 = cv2.fitLine(pts, cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()
        r = np.abs((pts - [x0, y0]) @ np.array([-vy, vx]))
        keep = r < max(1.2, np.percentile(r, 80))
        if keep.sum() < 8 or keep.all():
            break
        pts = pts[keep]
    return np.array([x0, y0], dtype=np.float64), np.array([vx, vy], dtype=np.float64)


def meet(a, b):
    (p1, d1), (p2, d2) = a, b
    ts = np.linalg.solve(np.array([d1, -d2]).T, p2 - p1)
    return p1 + ts[0] * d1


cap = cv2.VideoCapture(src)
if not cap.isOpened():
    raise SystemExit(f'Gagal membuka video: {src}')

frames = []
notches = []
while True:
    ok, f = cap.read()
    if not ok:
        break
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
    v, s = hsv[..., 2], hsv[..., 1]
    thr = max(200, int(np.percentile(v, 99.5)) - 28)
    m = ((v >= thr) & (s < 45)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    _, lab, stats, _ = cv2.connectedComponentsWithStats(m, connectivity=4)
    if len(stats) < 2:
        raise SystemExit('Area layar putih tidak terdeteksi pada salah satu frame.')
    k = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    blob = (lab == k).astype(np.uint8)
    blob = cv2.morphologyEx(blob, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    x, y, w, h = stats[k, :4]
    left, right, bottom, top = [], [], [], []
    for yy in range(int(y + 0.2 * h), int(y + 0.8 * h), 3):
        xs = np.flatnonzero(blob[yy])
        if xs.size:
            left.append((xs[0], yy))
            right.append((xs[-1] + 1, yy))
    for xx in range(int(x + 0.2 * w), int(x + 0.8 * w), 3):
        ys = np.flatnonzero(blob[:, xx])
        if ys.size:
            bottom.append((xx, ys[-1] + 1))
    for lo, hi in ((0.12, 0.21), (0.79, 0.88)):
        for xx in range(int(x + lo * w), int(x + hi * w)):
            ys = np.flatnonzero(blob[:, xx])
            if ys.size:
                top.append((xx, ys[0]))
    L, R, B, T = fit(left), fit(right), fit(bottom), fit(top)
    corners = [meet(T, L), meet(T, R), meet(B, R), meet(B, L)]
    frames.append(np.array(corners).ravel())

    tl, tr = corners[0], corners[1]
    width = np.linalg.norm(tr - tl)
    deep, depth = [], []
    for kk in np.linspace(0.15, 0.85, 141):
        px, py = tl + (tr - tl) * kk
        ys = np.flatnonzero(blob[:, int(round(px))])
        if ys.size and ys[0] - py > width * 0.035:
            deep.append(kk)
            depth.append((ys[0] - py) / width)
    if deep:
        notches.append((min(deep), max(deep), float(np.median(depth))))

arr = np.array(frames)
raw = arr.copy()
kern = np.array([1, 2, 3, 2, 1], dtype=np.float64) / 9
pad = np.pad(arr, ((2, 2), (0, 0)), mode='edge')
smooth = np.stack([np.convolve(pad[:, j], kern, mode='valid') for j in range(arr.shape[1])], axis=1)
dev = np.abs(raw - smooth).max(1)
w_mean = np.mean([np.linalg.norm(fr[2:4] - fr[0:2]) for fr in smooth])
res = {
    'src': src,
    'fps': 30,
    'frames': [[round(float(v_), 2) for v_ in fr] for fr in smooth],
    'notch': {
        'from': round(float(np.median([n_[0] for n_ in notches])), 4) if notches else None,
        'to': round(float(np.median([n_[1] for n_ in notches])), 4) if notches else None,
        'depth': round(float(np.median([n_[2] for n_ in notches])), 4) if notches else None,
    },
}
with open(out, 'w', encoding='utf-8') as fh:
    json.dump(res, fh, separators=(',', ':'))
worst = np.argsort(dev)[-3:][::-1]
print(f'{len(frames)} frame, lebar layar {w_mean:.0f} px, koreksi maks {dev.max():.2f} px (frame {list(worst)}), median {np.median(dev):.2f}, notch {res["notch"]}')
