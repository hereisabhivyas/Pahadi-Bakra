## Architecture

- Keep TanStack Start file-based routing and route head metadata; the platform router is fixed, so do not introduce React Router or Helmet.
- Store business records and editorial text in typed `src/data` modules; reusable page templates must consume data rather than duplicate business rules.
- Read content through React Query and `src/api` adapters, with an external API switch; no built-in backend is used because the owner supplies a separate API.
- Keep enquiry delivery explicit: without a successful external API response, show a direct-contact fallback rather than a simulated success.
- Centralize photography through `src/data/images.ts` with bundled image imports from `src/assets`; replacements must not require template edits. Retain old asset pointers for earlier deployments.
- Define presentation tokens and shared layout styles in `src/styles.css`; use semantic button variants and accessible dialog primitives.
- Animations live in src/components/site/motion.tsx (Framer Motion + Lenis) and must respect prefers-reduced-motion; why: one place to tune or disable motion.
- Keep original Custom Journeys editorial content in its typed data module and its presentation styles page-scoped; why: reference-page updates must not change other pages.
- Serve government work and verified sponsors together at /field-work/collaborations, redirecting the former government URL; why: shared navigation must lead to one page without breaking existing links.
