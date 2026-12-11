# AI Tools Hub: how to add a tool

The page `ai-tools.html` builds itself from `tools/registry.js`. You do not edit the page to add a tool.

1. Put a square logo in `images/tools/` (SVG, PNG or WebP, 128 x 128 or larger).
2. Open `tools/registry.js` and add an entry to the `window.AI_TOOLS` list. The comment at the top of that file shows every field.
3. Commit and push. GitHub Pages updates in a minute or two.

Status values:

- `"live"`: shows a card with an Open Tool button. With `embed: true` it also gets a live preview and a tab above the preview.
- `"soon"`: shows a dashed Coming soon card with no button and nothing embedded.

To launch a coming-soon tool, change its `status` to `"live"` and add `logo`, `url`, `tags` and `embed`.

Files:

- `registry.js`: the list of tools (the only file you normally edit).
- `hub.js`: draws the cards and runs the preview (loading spinner, error message, retry).
- `../images/tools/`: tool logos.
