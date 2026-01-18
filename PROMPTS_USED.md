## PROMPTS_USED

## Install (ordered)

1. App dependencies:

```bash
npm install react react-dom react-router-dom react-hook-form react-redux @reduxjs/toolkit @tanstack/react-query axios react-icons
```

2. Dev dependencies / tools:

```bash
npm install -D vite @vitejs/plugin-react postcss autoprefixer json-server eslint
```

3. Start servers locally:

```bash
json-server --watch db.json --port 5000
npm run dev
```

---

## Prompts used (chronological, summarized)

1. i see there is no css being applied to any of my files
2. remove tailwind, now use custom css for all files, change css everywhere in all files (project objective + requirements provided)
3. PostCSS/Tailwind error handling: updated `postcss.config.cjs` when Vite suggested `@tailwindcss/postcss`
4. remove tailwind, now use custom css for all files (confirmation)
5. Replace Tailwind utility classes across components with semantic custom classes and add `src/index.css` styles
6. update readme files as per instructions
7. Please make readme file like this (user supplied exact README content)
8. update this as per instructions (follow-up README edits)
9. please make it optimize keep only necessary (concise README request)
10. write all prompts by which my project be made , make it like i have installed this first then this inside prompts_used.md (current request)
