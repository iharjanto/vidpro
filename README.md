# VidPro
Shared production rules for ChatGPT and Codex. Start with AGENTS.md. Configure defaults in config.json. The workflow and handoff contract are in WORKFLOW.md and schemas/content-package.schema.json.

ChatGPT prompt: Produce an episode about [topic] using vidpro rules. Return the verified Drive content package ID.

Codex prompt: Load episode package [Drive file ID] using vidpro rules. Build and validate the full Remotion Studio preview. Wait for approval before final rendering.

Setup required: choose Drive root folder, configure local production workspace and TTS provider, and test Drive retrieval in Codex. Null settings are unresolved, not working defaults. The public repository must not contain secrets or private episode data.
