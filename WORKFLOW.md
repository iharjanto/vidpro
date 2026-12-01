# VidPro workflow v1.0

## Start
Manual trigger with topic and optional configuration overrides. Record the rules commit and effective configuration in the episode package. No scheduled production or intermediate creative approval. Stop only for missing essential inputs, unavailable required capabilities, or failed validation; report the blocker.

## Content (ChatGPT)
Research and distinguish sourced facts, assumptions and estimates. Produce script and storyboard with stable scene IDs. Discover existing assets in the shared Drive library before generating new ones. Reuse compatible assets; generate only missing visuals with consistent style, character references and lighting. Upload new assets to Drive, verify file metadata, record file IDs and local relative paths. Do not overwrite existing asset versions. Use content package schema. Save the package to Drive and return its file ID. Mark CONTENT_READY only after required files and references are verified. One manual handoff to Codex.

## Production (Codex)
Read the package and rules revision. Validate schema and resolve assets to local workspace; verify file integrity where hashes exist. If an asset is missing, reuse or generate with an available configured provider, otherwise report blocker. Generate voice-over; use actual audio durations for timing. Implement reusable Remotion components, data-driven graphics, subtitles and motion. Run typecheck, applicable tests, asset checks and preview checks. Open complete Remotion Studio preview; mark PREVIEW_READY only when checks pass. Do not render final MP4 without explicit user approval of this preview revision.

## Review and render
If rejected, revise only affected dependencies and repeat checks and preview. Any material change invalidates prior approval. After explicit approval, render final MP4 and verify output plays, duration, audio and expected resolution; mark PRODUCTION_COMPLETE. On failure report blocker and last valid state. Never publish automatically.

## Storage
GitHub vidpro stores rules, schemas and configuration only. Google Drive stores reusable assets, episode packages and optional exports. Keep credentials local and use authenticated Drive access; never make assets public by default. Use stable asset IDs, immutable versions and hashes when available. Keep a shared asset index in Drive, updated after verified upload; avoid duplicate IDs and concurrent overwrites. Local paths must be relative, never contain traversal. No silent provider substitution.
