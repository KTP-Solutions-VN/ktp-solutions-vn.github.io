#!/usr/bin/env python3
"""Đồng bộ kiosk Visa booth (repo NoatToan/vd-booth-demo, chạy thật ở https://vd-booth-demo.vercel.app) vào
showcase/fintech/visa-booth/ để chạy trong playground của website.

    python3 showcase/_tools/sync_booth.py [đường_dẫn_clone]     # mặc định ~/Documents/Projects/NoatToan/vd-booth-demo

- Chỉ chép bộ file chạy kiosk: danh sách sw-assets.json của repo (cũng là danh sách cache offline), bỏ lead/ (form gửi về
  /api) và sw.js. Không chép docs/, figma/ thô, tests/, scripts/, api/, status/, tvcheck/, node_modules…
- Áp các bản vá cho showcase (idempotent, chạy lại không vá chồng):
  · không đăng ký service worker (SW đăng ký dưới origin website sẽ cache cả site);
  · không gửi heartbeat về /api/heartbeat, không tự tải lại trang (2 giờ / watchdog / lỗi liên tiếp);
  · không bật toàn màn hình khi chạm lần đầu (kiosk nằm trong iframe playground);
  · QR màn hoàn tất trỏ về trang demo gốc (không trỏ form lead của khách).
- Không sửa repo booth. In ra file đã thêm / đổi / xoá.
"""
import hashlib
import json
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
DEST = ROOT / "showcase/fintech/visa-booth"
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path.home() / "Documents/Projects/NoatToan/vd-booth-demo")
SKIP = ("lead/", "sw.js")

# (file, chuỗi gốc, chuỗi thay) — chuỗi thay chứa dấu "showcase:" để nhận ra đã vá
PATCHES = [
    ("app.js",
     "const QR_URL = z => P.get('qr') || `https://vd-booth-demo.vercel.app/lead/?exp=${z}`;",
     "const QR_URL = z => P.get('qr') || 'https://vd-booth-demo.vercel.app/'; // showcase: QR trỏ trang demo gốc, không trỏ form lead"),
    ("app.js",
     "const RELOAD_MS = (P.has('reload') ? +P.get('reload') : 2) * 3600e3;",
     "const RELOAD_MS = 0; // showcase: không tự tải lại trang"),
    ("app.js",
     "async function safeReload(why) {",
     "async function safeReload(why) { return; // showcase: không tự tải lại (watchdog / lỗi liên tiếp) trong iframe playground\n"),
    ("app.js",
     "if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && (!LOCAL || P.has('sw')) && !P.has('nosw')) navigator.serviceWorker.register('sw.js').catch(() => {});",
     "// showcase: không đăng ký service worker (đăng ký dưới origin website sẽ cache cả site)"),
    ("app.js",
     "function beat() {\n",
     "function beat() { return; // showcase: không gửi heartbeat về /api\n"),
    ("app.js",
     "addEventListener('pointerdown', function fs() {",
     "if (window.self === window.top) addEventListener('pointerdown', function fs() { // showcase: không bật fullscreen trong iframe"),
]


def digest(p):
    return hashlib.sha1(p.read_bytes()).hexdigest() if p.is_file() else None


def main():
    if not (SRC / "sw-assets.json").is_file():
        sys.exit(f"Không thấy {SRC}/sw-assets.json — truyền đường dẫn clone vd-booth-demo làm tham số.")
    files = [f for f in json.loads((SRC / "sw-assets.json").read_text())["files"] if not f.startswith(SKIP)]
    before = {p.relative_to(DEST).as_posix(): digest(p) for p in DEST.rglob("*") if p.is_file()} if DEST.exists() else {}
    if DEST.exists():
        shutil.rmtree(DEST)
    for f in files:
        (DEST / f).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(SRC / f, DEST / f)
    for f, old, new in PATCHES:
        p = DEST / f
        t = p.read_text(encoding="utf-8")
        if new in t:
            continue
        if t.count(old) != 1:
            sys.exit(f"Không vá được {f}: không thấy đúng 1 chỗ «{old[:60]}…» (bản booth đã đổi — sửa PATCHES).")
        p.write_text(t.replace(old, new, 1), encoding="utf-8")
    after = {p.relative_to(DEST).as_posix(): digest(p) for p in DEST.rglob("*") if p.is_file()}
    added = sorted(set(after) - set(before))
    removed = sorted(set(before) - set(after))
    changed = sorted(k for k in set(after) & set(before) if after[k] != before[k])
    for tag, lst in (("+", added), ("~", changed), ("-", removed)):
        for k in lst:
            print(tag, k)
    size = sum((DEST / k).stat().st_size for k in after)
    print(f"→ {DEST.relative_to(ROOT)}: {len(after)} file, {size / 1048576:.1f} MB "
          f"({len(added)} mới, {len(changed)} đổi, {len(removed)} xoá)")


if __name__ == "__main__":
    main()
