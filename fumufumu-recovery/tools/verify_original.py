#!/usr/bin/env python3
"""Compare the recovery dist/ with the shipped zip (file hashes)."""
import hashlib
import sys
import zipfile
from pathlib import Path

ZIP = Path(sys.argv[1] if len(sys.argv) > 1 else "/home/z/my-project/upload/7.9.6_0.zip")
DIST = Path(sys.argv[2] if len(sys.argv) > 2 else "dist")

EXPECTED_CHANGES = {"7.9.6_0/manifest.json"}  # update_url removed on purpose


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def main() -> int:
    if not ZIP.exists():
        print(f"zip not found: {ZIP}")
        return 2
    if not DIST.exists():
        print(f"dist not found: {DIST}")
        return 2

    ok = changed = missing = extra = 0
    with zipfile.ZipFile(ZIP) as zf:
        names = [n for n in zf.namelist() if not n.endswith("/")]
        for name in names:
            rel = name.split("/", 1)[1] if "/" in name else name
            target = DIST / rel
            if not target.exists():
                print(f"MISSING  {rel}")
                missing += 1
                continue
            original = sha256(zf.read(name))
            recovered = sha256(target.read_bytes())
            if original == recovered:
                ok += 1
            elif name in EXPECTED_CHANGES:
                print(f"CHANGED  {rel}  (expected: update_url removed)")
                changed += 1
            else:
                print(f"DIFF     {rel}")
                changed += 1

    dist_files = {p.relative_to(DIST).as_posix() for p in DIST.rglob("*") if p.is_file()}
    zip_files = {n.split("/", 1)[1] if "/" in n else n for n in names}
    for rel in sorted(dist_files - zip_files):
        print(f"EXTRA    {rel}")
        extra += 1

    print("-" * 50)
    print(f"identical={ok} changed={changed} missing={missing} extra={extra}")
    return 0 if missing == 0 and changed <= len(EXPECTED_CHANGES) else 1


if __name__ == "__main__":
    sys.exit(main())
