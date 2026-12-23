# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).



## 2.1.0 (2026-12-23)
- [x] Moving to preact 11.x.x;
- [x] Dependency update. Ask-for-promise - v.3.2.2;
- [x] Typescript - v.7.1.2;
- [x] No source changes were needed for Preact 11. The controller only calls `render(vnode, container)`, `hydrate(vnode, container)` and `h()`, and Preact 11 left them unchanged. Nothing in `src/` uses the APIs that changed: `render`'s third `replaceNode` argument, `Component.base`, `defaultProps`, automatic `px` style units, `forwardRef` or custom `on*` event names. The peer dependency stays `preact >=10.0.0`, and the same code runs on Preact 10 and 11.
- [x] Removed the `@preact/preset-vite` dev dependency. Nothing in the repo uses JSX syntax (all components use `h()`), so the preset only brought the JSX transform and hot reload for the demo. It also pulled in `vite-prerender-plugin`, which pins an outdated `node-html-parser@^6` with vulnerable `css-select`, `css-what` and `domutils` versions. `npm audit` is now clean.
- [x] The `dist/` bundles were rebuilt with Vite 8.4.5. The output is formatted differently, but the code does the same thing.
- [x] Note for CommonJS and UMD consumers: Preact 11 ships only ES modules. The `.cjs` build still calls `require("preact")`, which needs a Node version that can `require()` ES modules (Node 20.19+ / 22.12+). The UMD build expects a global `window.preact`, and Preact 11 no longer provides one, so `<script>` tag users must put Preact on that global themselves or stay on Preact 10.



## 2.0.1 (2026-10-27)
- [x] **Fix: TypeScript consumers could not resolve the package types at all.** `package.json#exports` had no `types` condition, so TypeScript ignored the top-level `"types"` field and every consumer using `moduleResolution: node16`, `nodenext` or `bundler` got `TS2307: Cannot find module '@peter.naydenov/visual-controller-for-preact'`. The `exports` map now points each condition at its own declaration file — `dist/index.d.ts` for `import`, `dist/index.d.cts` for `require`.
- [x] **Fix: `new VisualController()` did not type-check** (`TS7009: 'new' expression, whose target lacks a construct signature`). TypeScript's declaration emit for a JSDoc function is always `declare function X(...)` — a call signature with no construct signature — and a JSDoc type literal cannot express `new (...)` either, so the documented usage failed for every TypeScript consumer. A new type-only entry (`src/index.ts` → `dist/index.d.ts`) declares the default export with both a call signature and a construct signature. Both forms work at runtime — `VisualController` returns the instance object, and a constructor returning an object hands that object back.
- [x] **Fix: `SetupUpdates` was typed as `Object`**, which made `html.getApp('header').changeMessage('...')` a type error. It is now `Record<string, any>`, so component-provided methods are reachable without a cast.
- [x] CommonJS declarations (`dist/main.d.cts`, `dist/index.d.cts`) are generated next to the ESM ones, so `require()` consumers get types as well (`TS1479` otherwise).
- [x] Fix: the test suite could not run. It created a second JSDOM instance and assigned it to `global.document`, which throws on jsdom 30 (`Cannot set property document of [object Window] which has only a getter`) — vitest's `jsdom` environment already provides those globals.



## 2.0.0 (2026-08-03)
- [x] **Breaking change.** Region-based API. The v1 `id`-based API (`publish(component, data, id)` etc.) is removed. Regions are defined with the inlined dim subset (see `src/dim.js`) via the new `set` method, which mirrors `dim.set` exactly.
- [x] New API: `set`, `publish(alias, component, data?, extraParams?)`, `destroy`, `has`, `getApp`, `isEmpty`, `list`, `reset`.
- [x] Multiple placeholders can coexist inside a single parent without DOM `id` collisions — selection is by alias returned from the `set` callback.
- [x] Destroying an app empties the region but keeps the markers, so the same alias can host a different app later.
- [x] Mount container is a bare `<span style="display:contents">` — invisible to layout, no DOM wrapper authored by the user.
- [x] SSR hydration preserved: when the range already contains content at publish time, the controller picks it as the mount target (single element → direct mount, multiple siblings → wrapped in a mount span) and uses `hydrate`. Preact hydrates the existing DOM in place.
- [x] `isEmpty(alias)` delegates to the inlined dim's `range.isEmpty()` — returns `true` for collapsed or orphaned ranges, `undefined` for unknown aliases.
- [x] `destroy()` is polymorphic — accepts no argument (destroys every published app, returns count), an alias string, or an array of alias strings. Markers stay in the DOM in every form.
- [x] No `@peter.naydenov/dim` dependency. The slim subset of dim the controller uses is inlined in `src/dim.js`. The file header documents the upstream reference for syncing if the official package changes.
- [x] `extraParams` slot accepted but ignored — reserved for future use.



## 1.0.2 (2026-07-24)
- [x] Dependency update. Ask-for-promise v.3.2.0;
- [x] Typescript 7.x.x;



## 1.0.1 (2026-05-25)
- [x] Dependency update. Ask-for-promise v.3.1.1;



## 1.0.0 (2026-04-19)
- [x] Initial release of Visual Controller for Preact;
- [x] Methods: `publish`, `getApp`, `destroy`, `has`;
- [x] Support for dependencies injection;
- [x] Support for setupUpdates for external component manipulation;
- [x] Support for SSR/hydration;
- [x] JSDoc documentation;
- [x] Test suite with vitest;