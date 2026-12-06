"""Local workflow safeguard. Run from the production workspace."""
import argparse
import hashlib
import json
from pathlib import Path

def fingerprint(root, manifest):
    root = Path(root).resolve()
    paths = json.loads(Path(manifest).read_text(encoding="utf-8"))
    if not isinstance(paths, list) or not paths or any(not isinstance(p, str) for p in paths):
        raise ValueError("Manifest must be a nonempty list of relative file paths")
    if len(set(paths)) != len(paths):
        raise ValueError("Duplicate paths")
    digest = hashlib.sha256()
    for name in sorted(paths):
        rel = Path(name)
        path = (root / rel).resolve()
        if rel.is_absolute() or ".." in rel.parts or not path.is_relative_to(root) or not path.is_file():
            raise ValueError("Invalid or missing input: " + name)
        digest.update(json.dumps([name, hashlib.sha256(path.read_bytes()).hexdigest()]).encode())
    return digest.hexdigest()

def verify(root, manifest, status, episode):
    data = json.loads(Path(status).read_text(encoding="utf-8"))
    actual = fingerprint(root, manifest)
    if data.get("episode_id") != episode or data.get("state") != "APPROVED" or data.get("preview_fingerprint") != actual or data.get("approved_fingerprint") != actual:
        raise ValueError("Render denied: missing or stale approval")
    return actual

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["fingerprint", "verify"])
    parser.add_argument("--root", required=True)
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--status")
    parser.add_argument("--episode")
    args = parser.parse_args()
    try:
        if args.action == "verify":
            if not args.status or not args.episode:
                raise ValueError("Status and episode required")
            print(verify(args.root, args.manifest, args.status, args.episode))
        else:
            print(fingerprint(args.root, args.manifest))
    except (ValueError, OSError) as exc:
        parser.exit(1, str(exc) + "\n")
