#!/usr/bin/env python3
"""Create dist-safe/ where the Tinder token relay is blocked.

The content script still reads TinderWeb/APIToken locally, but the background
fetch proxy rejects the tinder_message URL, so nothing is transmitted.
"""
import shutil
import sys
from pathlib import Path

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "dist")
DST = Path(sys.argv[2] if len(sys.argv) > 2 else "dist-safe")

ALLOWLIST = "var nd=[`https://us-central1-fumufumu-extension.cloudfunctions.net/tinder_message`]"
PATCHED = "var nd=[]"


def main() -> int:
    if not SRC.exists():
        print(f"source not found: {SRC}")
        return 2
    if DST.exists():
        shutil.rmtree(DST)
    shutil.copytree(SRC, DST)

    bg = DST / "background.js"
    code = bg.read_text(encoding="utf-8")
    count = code.count(ALLOWLIST)
    if count != 1:
        print(f"allowlist pattern found {count} times (expected 1); aborting")
        return 1
    bg.write_text(code.replace(ALLOWLIST, PATCHED), encoding="utf-8")
    print(f"wrote {DST} (background fetch allowlist emptied)")
    print("note: content.js still reads the token locally, but the relay is blocked")
    return 0


if __name__ == "__main__":
    sys.exit(main())
