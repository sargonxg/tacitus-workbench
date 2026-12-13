"""Check the Workbench native sources before invoking any bundled code."""

from hashlib import sha256
import json
from pathlib import Path

VENDOR = Path(__file__).resolve().parents[1] / "vendor"


def verify(vendor: Path) -> int:
    root = vendor / "capsule-core"
    manifest = json.loads((vendor / "capsule-core.json").read_text(encoding="utf-8"))
    if manifest["commit"] != "6bbdb0764b2bc7d7b05804c79ce9b5505c3bfc95":
        raise ValueError("Unexpected native source pin")
    if root.is_symlink() or not root.is_dir():
        raise ValueError("Missing or linked native source directory")
    expected = manifest["sha256"]
    seen = set()
    for path in root.rglob("*"):
        if path.is_symlink():
            raise ValueError(f"Linked path in native source tree: {path}")
        if path.is_dir():
            continue
        name = path.relative_to(root).as_posix()
        if not path.is_file() or name not in expected:
            raise ValueError(f"Unexpected native source: {name}")
        if sha256(path.read_bytes()).hexdigest() != expected[name]:
            raise ValueError(f"Native source mismatch: {name}")
        seen.add(name)
    if not seen or seen != set(expected):
        raise ValueError(f"Missing native sources: {sorted(set(expected) - seen)}")
    return len(seen)


if __name__ == "__main__":
    print(f"Verified {verify(VENDOR)} native source files.")
