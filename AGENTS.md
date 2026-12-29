# Vite + React Router project instructions

- Keep the `react-router` build profile in `site.json`. This Vite + React site uses React Router Framework Mode with `ssr: false`. Keep `package.json` and `package-lock.json` in sync.
- Put shared styles in `app/styles.css` and import it in `app/root.tsx`. Put shared navigation and footer in `PreviewLayout` so the editor and release render the same shell. Keep document tags and React Router scripts in `Layout`.
- Use Preview to check the saved draft. Preview compiles client code with esbuild-wasm. Keep route modules under `app/routes/` and use client loaders for draft data.
- Keep `ssr: false` in `react-router.config.ts` for static hosting. The default `prerender: true` generates HTML for all fixed routes at publication, including fixed routes added later. It skips parameterized routes and wildcards such as `/app/*`. Set `prerender: false` to publish a client-rendered app, or use an explicit list such as `["/", "/about"]` to select URLs. Include `/` in an explicit list and supply concrete URLs for any dynamic pages you want to prerender.
- Keep build inputs local because the release build has no network access. Keep private data out of HTML and serialized loader results. Load application data in the browser through authenticated APIs. Static hosting cannot run server actions or headers functions.
- When prerendering, put client-only routes at `/app` or below it. Publication serves React Router's `build/client` output and uses a separate shell for these routes.
- Store images as separate files in `public/assets/`. Check the release build before publishing.
