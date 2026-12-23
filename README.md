# CRUD by Angular

An Angular 17 workspace with two applications, `admin` and `user`.

## admin

A working tasks CRUD demo: add, edit, toggle and delete tasks against an in-memory store. Nothing is sent to a server, and a reload starts the list over.

- `projects/admin/src/app/app.component.ts` - the whole screen: template, styles and the in-memory store.
- Built output is committed in `docs/` and served from GitHub Pages: https://ziadtaham.github.io/angular-student-crud-spa/
- Rebuild with `npx ng build admin --base-href=/angular-student-crud-spa/ --output-path=dist/ascrud --ssr=false --prerender=false`, then copy `dist/ascrud/browser/*` into `docs/`.

## user

The Angular CLI scaffold, unmodified. It is not deployed.

## What this is not

- No backend, no persistence, no authentication.
- `projects/admin/src/app/app.component.html` is left over from the scaffold and is no longer referenced; the component uses an inline template.
