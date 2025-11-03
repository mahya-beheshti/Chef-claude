# Chef Claude

> A small React + Vite demo for recipe suggestions and browsing with AI-assisted recipe generation.

## Overview

`chef-claude` is a lightweight React app scaffolded with Vite. It includes a small UI for browsing recipes and an AI integration that can generate recipe suggestions from a list of ingredients using the Hugging Face Inference API (the project also has the Anthropic SDK listed as a dependency).

This README explains how to install, run, and develop the project locally, plus notes about the AI integration in `src/ai.js`.

## Tech stack

-   React (v19)
-   Vite (dev/build tooling)
-   Hugging Face Inference client (`@huggingface/inference`) for AI chat-completions
-   (Dependency present) Anthropic SDK (`@anthropic-ai/sdk`)
-   Markdown rendering with `react-markdown` and `remark-gfm`

## Quick start (Windows PowerShell)

1. Install dependencies

```powershell
npm install
```

2. Start the dev server

```powershell
npm run dev
```

3. Build for production

```powershell
npm run build
```

4. Preview a production build

```powershell
npm run preview
```

## Environment variables

The project uses Vite environment variables. To enable the AI recipe generation with Hugging Face, create a `.env` file in the project root (or set the variable in your environment) with:

```
VITE_HF_ACCESS_TOKEN=your_huggingface_api_token_here
```

Notes:

-   `VITE_` prefix is required so Vite exposes the variable to the client-side code.
-   `src/ai.js` reads `import.meta.env.VITE_HF_ACCESS_TOKEN` to initialize the HF client.

If you plan to use Anthropic tools (dependency present), add the appropriate env variables and consult Anthropic's SDK docs — the current codebase does not require an Anthropic token by default.

## Project structure (important files)

-   `index.html` – Vite entry HTML
-   `src/main.jsx` – React app entrypoint
-   `src/App.jsx`, `src/App.css` – root App component and styles
-   `src/ai.js` – AI helper that calls the Hugging Face Inference client and exports `getRecipeFromMistral(ingredientsArr)`
-   `src/components/` – UI components used in the app (Header, Main, Recipe, Ingredients, Loader, etc.)
-   `public/` – static assets
-   `package.json` – scripts and deps

Tip: The AI system prompt and default model are defined in `src/ai.js`. Edit that file to adjust the assistant's behavior, model choice, or response formatting.

## How the AI integration works (brief)

-   `src/ai.js` initializes an `InferenceClient` from `@huggingface/inference` using `VITE_HF_ACCESS_TOKEN`.
-   `getRecipeFromMistral(ingredientsArr)` formats the user's ingredients into a message, sends a chatCompletion request to a model (`mistralai/Mixtral-8x7B-Instruct-v0.1` by default), and returns the AI-generated Markdown recipe string.
-   Errors return a friendly fallback string and are logged to the console.

## NPM scripts

The following scripts are available (from `package.json`):

-   `npm run dev` — start Vite dev server
-   `npm run build` — build production bundle
-   `npm run preview` — preview production build locally
-   `npm run lint` — run ESLint across the project

## Development notes

-   To change the AI prompt or output format, edit `src/ai.js`.
-   Keep secrets out of source control. Add `.env` to `.gitignore` if you store tokens locally.
-   The project uses React 19 and Vite; ESLint is configured in `eslint.config.js`.

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository
2. Create a feature branch
3. Open a pull request with a clear description of changes

Add tests or a short demo to demonstrate behaviour for larger changes.

## License

This project has no license specified. Add a `LICENSE` file or update this section with the appropriate license before sharing publicly.

---

If you'd like, I can also:

-   add a sample `.env.example` file
-   add a short CONTRIBUTING.md
-   or generate a small PR that wires a README badge and basic CI/test scaffolding

If you want any of the above, tell me which and I'll add it.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

-   [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
-   [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
