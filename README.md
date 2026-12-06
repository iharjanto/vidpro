# VidPro v2
Manual-trigger, Studio-first video production. See [WORKFLOW.md](WORKFLOW.md) for the authoritative process and [acceptance tests](workflow/acceptance.md).
Commands in ChatGPT or Codex:
- PLAN EP001 | idea | config/explainer-youtube.json
- BUILD EP001 | Drive package ID
- REVISE EP001 | changes
- APPROVE & RENDER EP001 | exact preview fingerprint
- STATUS EP001
Android can plan using ChatGPT/Codex and control a connected production PC using Codex Remote or remote desktop where available. PC executes Remotion and TTS. GitHub holds public rules only; Google Drive holds private handoffs/assets, and the local production workspace holds Remotion code. Configure Drive root, workspace, TTS and image access before pilot. No automatic phase transitions. No publishing.

## Remotion Studio untuk seri Sistem Linear

Pada branch `storyboard/sistem-linear`, jalankan `npm ci` dari root VidPro. Contoh membuka Pertemuan 3 dari root:

```sh
npm run studio -- SL-EP03 --port=3153
```

Gunakan `SL-EP01` atau `SL-EP02` untuk episode lain. Perintah `npm run studio` juga tersedia dari folder episode setelah instalasi root. Root menyimpan `package-lock.json`, `.npmrc`, dan instalasi `node_modules`. Bila sebelumnya memasang dependensi di tiap episode, pindahkan `node_modules` lama dari folder episode agar instalasi root dipakai.
