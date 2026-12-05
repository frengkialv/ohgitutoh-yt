# Oh Gitu Toh! — YouTube Shorts

Source for the "Oh Gitu Toh!" YouTube channel: short animated explainers in Indonesian, made with [Remotion](https://www.remotion.dev/).

| Folder | Contents |
|---|---|
| `oh-gitu-toh/` | All videos (AC, kopi luwak, Coca-Cola, pesawat, pisang, mesin motor): scenes, illustrations, narration, sound effects, YouTube titles and descriptions. See [oh-gitu-toh/README.md](oh-gitu-toh/README.md). |
| `channel-branding/` | Channel icon, banner and channel description. |
| `.claude/skills/` | Remotion skills used by Claude Code in this project. |

Not in the repo: `node_modules/`, rendered videos in `out/` (re-render them with `npx remotion render`), and `.env` (holds `ELEVENLABS_API_KEY`).

Setup: `cd oh-gitu-toh && npm install && npx remotion studio`.
