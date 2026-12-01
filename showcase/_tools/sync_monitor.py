#!/usr/bin/env python3
"""Đồng bộ prototype giám sát quan trắc môi trường (repo monitor-dashboard, thư mục ui-prototype/prototype — bản desktop) vào
showcase/environment/monitor/ và white-label theo showcase/_tools/whitelabel/monitor.json
(bảng này chứa tên gốc của khách nên chỉ ở local — .gitignore; mất file thì không chạy lại được, giữ bản sao riêng).

    python3 showcase/_tools/sync_monitor.py [đường_dẫn_repo]    # mặc định ~/Documents/Projects/personal/monitor-dashboard

- Chỉ chép bản chạy: index.html, assets/, screens/ (không chép ui-kit-brief.md / progress.md vì còn tên khách và tên menu gốc).
  Bản tablet (ui-prototype/prototype-tablet) không chép: cùng nội dung từng màn, chỉ khác vỏ điều hướng.
- 'append': CSS nối thêm vào cuối file (chỉnh tương phản chữ cho R8 — bản gốc dùng xám nhạt / màu trạng thái làm chữ).
- White-label trên mọi file .html / .js / .css: 'regex' rồi 'replace' (dài trước; chuỗi có "&" tự thêm biến thể "&amp;").
  Chạy lại nhiều lần vẫn ra cùng kết quả (chép lại từ nguồn rồi mới thay).
- Sau khi thay, mọi chuỗi trong 'forbid' (tên gốc, không phân biệt hoa thường) phải còn 0 lần, không thì dừng và báo file.
- Không sửa repo nguồn. In ra file đã thêm / đổi / xoá.
"""
import hashlib
import json
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
DEST = ROOT / "showcase/environment/monitor"
MAP = ROOT / "showcase/_tools/whitelabel/monitor.json"
REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path.home() / "Documents/Projects/personal/monitor-dashboard")
SRC = REPO / "ui-prototype/prototype"
COPY = ["index.html", "assets", "screens"]
TEXT = {".html", ".js", ".css"}


def digest(p):
    return hashlib.sha1(p.read_bytes()).hexdigest()


def main():
    if not (SRC / "index.html").is_file():
        sys.exit(f"Không thấy {SRC}/index.html — truyền đường dẫn repo monitor-dashboard làm tham số.")
    m = json.loads(MAP.read_text(encoding="utf-8"))
    pairs = []
    for a, b in m["replace"]:
        pairs.append((a, b))
        if "&" in a and "&amp;" not in a:
            pairs.append((a.replace("&", "&amp;"), b.replace("&", "&amp;")))
    pairs.sort(key=lambda p: len(p[0]), reverse=True)
    rx = re.compile("|".join(re.escape(a) for a, _ in pairs))
    table = dict(pairs)

    before = {p.relative_to(DEST).as_posix(): digest(p) for p in DEST.rglob("*") if p.is_file()} if DEST.exists() else {}
    if DEST.exists():
        shutil.rmtree(DEST)
    DEST.mkdir(parents=True)
    for item in COPY:
        s = SRC / item
        shutil.copytree(s, DEST / item) if s.is_dir() else shutil.copy2(s, DEST / item)
    for junk in DEST.rglob(".DS_Store"):
        junk.unlink()

    bad = []
    forbid = [f.lower() for f in m["forbid"]]
    for f in sorted(p for p in DEST.rglob("*") if p.suffix in TEXT):
        t = f.read_text(encoding="utf-8")
        for pat, rep in m.get("regex", []):
            t = re.sub(pat, rep, t, flags=re.S)
        t = rx.sub(lambda x: table[x.group(0)], t)  # một lượt, khớp dài nhất trước: không thay chồng lên chuỗi đã thay
        f.write_text(t, encoding="utf-8")
        low = t.lower()
        bad += [f"{f.relative_to(DEST)}: «{w}»" for w in forbid if w in low]
    if bad:
        sys.exit("Còn tên gốc sau khi white-label (thêm vào 'replace' của monitor.json):\n  " + "\n  ".join(bad))

    for rel, css in m.get("append", {}).items():  # bổ sung (VD: chỉnh tương phản chữ cho R8), thêm 1 lần sau khi chép lại từ nguồn
        f = DEST / rel
        f.write_text(f.read_text(encoding="utf-8").rstrip("\n") + "\n" + css, encoding="utf-8")

    after = {p.relative_to(DEST).as_posix(): digest(p) for p in DEST.rglob("*") if p.is_file()}
    added, removed = sorted(set(after) - set(before)), sorted(set(before) - set(after))
    changed = sorted(k for k in set(after) & set(before) if after[k] != before[k])
    for tag, lst in (("+", added), ("~", changed), ("-", removed)):
        for k in lst:
            print(tag, k)
    size = sum((DEST / k).stat().st_size for k in after)
    print(f"→ {DEST.relative_to(ROOT)}: {len(after)} file, {size / 1024:.0f} KB "
          f"({len(added)} mới, {len(changed)} đổi, {len(removed)} xoá); 0 tên gốc còn lại")


if __name__ == "__main__":
    main()
