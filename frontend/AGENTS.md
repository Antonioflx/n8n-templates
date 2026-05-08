<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

## Stack References

### shadcn/ui
- Docs: https://ui.shadcn.com/
- Components are copy-pasted into `src/shared/components/ui/` via `npx shadcn add <component>`.
- All shadcn components use CVA (`class-variance-authority`) + Radix UI primitives.
- **Never** copy shadcn components into feature folders — they live only in `src/shared/components/ui/`.
- Config: `components.json` at the root of `frontend/`.

### Biome
- Docs: https://biomejs.dev/
- Config: `biome.json` at the **monorepo root** (covers `frontend/` and `backend/`).
- Rules enforced on frontend: `noUnusedImports`, `noUnusedVariables`, `noExplicitAny`, `useImportType`.
- Always use `import type` when the import is only used as a type — Biome will error otherwise.
- Formatter: tabs, single quotes, no semicolons.
