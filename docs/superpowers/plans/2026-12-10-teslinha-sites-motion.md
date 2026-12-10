# Teslinha Sites Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Criar e renderizar um vídeo vertical de criação de sites da Teslinha Suporte, guiado pelo prompt “motion 044”.

**Architecture:** Registrar uma composição nova no projeto `motion/`. Um storyboard com tempos e textos alimenta cenas React animadas por frame; uma vitrine de interfaces demonstrativas substitui os vídeos do cliente original. Reutilizar logo e música locais existentes.

**Tech Stack:** Remotion 4, React 19, TypeScript, Node test runner com tsx, Remotion renderer.

**Spec:** `docs/superpowers/specs/2026-12-10-teslinha-sites-motion-design.md`

## Global Constraints

- 1080×1920, 30 FPS, cerca de 41 segundos; `out/video.mp4`.
- Cores: `#050B1A`, `#101B36`, `#075BFF`, `#55B8FF`, `#FFFFFF`.
- Logo oficial, WhatsApp `(11) 91024-6542`, CTA “Peça seu site à Teslinha Suporte”.
- Exemplos sinalizados como demonstrativos; sem preço, prazo, garantia, métricas ou cliente real.
- Margem mínima de 80 px; texto legível em formato Story.
- Sem locução; música instrumental discreta.
- Trabalhar na branch atual, preservando arquivos alheios não rastreados.

---

### Task 1: Storyboard e contrato editorial

**Files:**
- Create: `motion/src/sites/storyboard.ts`
- Test: `motion/tests/sites-storyboard.test.ts`

**Interfaces:**
- Produces: `SITES_FPS`, `SITES_FRAMES`, `SITE_SCENES`, `findSiteScene(frame)`, `getSceneProgress(frame, scene)`.

- [x] **Step 1: Write the failing test.** Assert 1230 frames, contiguous scene coverage at start/end/boundaries, CTA and contact in final scene, and demonstrative labels in showcase scenes. Use literal expected values.
- [x] **Step 2: Verify RED.** Run `npx tsx --test tests/sites-storyboard.test.ts`; failure must be missing storyboard behavior.
- [x] **Step 3: Implement the smallest storyboard.** Define scene data, timing, and lookup; use approved copy and no source-client content.
- [x] **Step 4: Verify GREEN.** Run the focused test, then `npm run typecheck`.
- [x] **Step 5: Review.** Check copy against `docs/empresa.md` and the approved design.

### Task 2: Composition, demonstrative sites, and export

**Files:**
- Create: `motion/src/sites/SitesAd.tsx`
- Create: `motion/src/sites/SiteDemo.tsx`
- Create: `motion/scripts/render-sites.ts`
- Modify: `motion/src/Root.tsx`
- Modify: `motion/package.json`
- Modify: `motion/package-lock.json`
- Test: `motion/tests/sites-composition.test.tsx`

**Interfaces:**
- Consumes: `SITE_SCENES`, `findSiteScene(frame)`, `getSceneProgress(frame, scene)`, `brand` and `colors` from `src/config.ts`.
- Produces: `SitesAd` component, `TeslinhaSites` composition, `npm run sites:stills`, `npm run sites:preview`, `npm run sites:render`.

- [x] **Step 1: Write the failing test.** Render representative scenes as static React markup and assert the requested message, site examples, demonstrative notice, CTA, contact, and official logo source; verify scene-specific content changes by frame.
- [x] **Step 2: Verify RED.** Run `npx tsx --test tests/sites-composition.test.tsx`; failure must be missing composition behavior.
- [x] **Step 3: Implement.** Build motion scenes and original site demos, register composition, install matching `@remotion/google-fonts` version if needed, and add render scripts.
- [x] **Step 4: Verify GREEN.** Run focused tests, full `npm test`, and `npm run typecheck`.
- [x] **Step 5: Visual review.** Render stills throughout all scenes and near cuts; inspect safe areas, contrast, logo, typography, and demo labeling. Correct visual defects with a failing test for any behavioral bug.
- [x] **Step 6: Export and verify.** Render preview and final MP4, then inspect format/duration and decode. Record actual outcomes in `motion/README.md`.
- [x] **Step 7: Git review.** Inspect diff and GitHub Actions presence; stage only task files, commit and push according to repository instructions.
