"""Package the exported PNG sizes into a multi-resolution Windows/browser icon."""
import struct
from pathlib import Path

root = Path(__file__).resolve().parents[1]
images = [(size, (root / f"public/favicon-{size}.png").read_bytes()) for size in (16, 32, 48, 64)]
header = struct.pack("<HHH", 0, 1, len(images))
offset = len(header) + 16 * len(images)
entries = []
for size, image in images:
    entries.append(struct.pack("<BBBBHHII", size, size, 0, 0, 1, 32, len(image), offset))
    offset += len(image)
(root / "public/favicon.ico").write_bytes(header + b"".join(entries) + b"".join(image for _, image in images))
print("favicon.ico: 16, 32, 48 and 64px PNG entries")
