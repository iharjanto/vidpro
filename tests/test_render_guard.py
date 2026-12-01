import json
import tempfile
import unittest
from pathlib import Path
from tools.render_guard import fingerprint, verify

class GuardTests(unittest.TestCase):
    def test_approval_and_change(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            source = root / "scene.tsx"
            source.write_text("original")
            manifest = root / "manifest.json"
            manifest.write_text(json.dumps(["scene.tsx"]))
            status = root / "status.json"
            fp = fingerprint(root, manifest)
            data = dict(episode_id="EP001", state="STUDIO_READY", preview_fingerprint=fp)
            status.write_text(json.dumps(data))
            with self.assertRaises(ValueError):
                verify(root, manifest, status, "EP001")
            data.update(state="APPROVED", approved_fingerprint=fp)
            status.write_text(json.dumps(data))
            self.assertEqual(verify(root, manifest, status, "EP001"), fp)
            source.write_text("changed")
            with self.assertRaises(ValueError):
                verify(root, manifest, status, "EP001")
