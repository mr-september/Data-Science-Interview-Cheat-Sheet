<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1clAyHCZ8El3F8B7bH6BtlmcozuhRMOVN

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy (GitHub Pages)

This project is configured to build into a `docs/` folder so GitHub Pages can serve the site directly from the `main` branch (Settings → Pages → Branch: `main` → Folder: `/docs`).

- Make sure your repository name is `Data-Science-Interview-Cheat-Sheet` (or change the `base` in `vite.config.ts` to match the repo name).
- To build locally and create `docs/`: `npm run build`.
- `npm run deploy` is a convenience script that runs the build and ensures `docs/.nojekyll` is created so Pages doesn't try to process files with Jekyll.

Note: The AI quiz feature requires a Gemini API key. You can provide it 2 ways:
- Set `GEMINI_API_KEY` in a `.env.local` file for local dev; this is only used in the browser during client-side checks.
- Users of the deployed site must provide an API key locally in their browser login when tapping the quiz modal (it stores keys in localStorage).
