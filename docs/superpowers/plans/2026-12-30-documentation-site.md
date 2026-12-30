# Documentation Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished local VitePress site from the existing documentation pages.

**Architecture:** Keep root Markdown files as the content source. Add one VitePress configuration for navigation, search and deployment base, one focused stylesheet for visual identity, and a concise landing page. GitHub publishing remains deferred.

**Tech Stack:** VitePress 1.6.4, Node.js, npm, Markdown, CSS.

---

### Task 1: Site structure and navigation

**Files:** `package.json`, `package-lock.json`, `.vitepress/config.mts`, `.gitignore`, `index.md`.

- [x] Add npm scripts for local development, build and preview with VitePress 1.6.4.
- [x] Configure French labels, `/map-docs/` base, local search, top navigation and sidebar links to the eight Markdown pages.
- [x] Write the landing page with a short product explanation and links to installation, guide and audit.
- [x] Ignore generated build and dependency directories; install dependencies.
- [x] Run `npm run docs:build` and inspect generated pages and links; commit the working structure.

### Task 2: Visual identity and verification

**Files:** `.vitepress/theme/index.ts`, `.vitepress/theme/custom.css`, `README.md`.

- [x] Add a focused custom theme with consistent typography, accent colors and visible focus states in light and dark modes.
- [x] Explain the local development and build commands in `README.md`.
- [x] Run the build, verify the generated pages, and inspect desktop/mobile light/dark rendering.
- [x] Check the working tree and commit the theme and instructions.
