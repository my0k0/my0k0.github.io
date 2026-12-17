# Myo Ko Aung — Portfolio

React + Vite + TypeScript portfolio with a Markdown blog.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Edit content

- **Profile, experience, projects, skills, education:** `src/data.ts`
- **Styles / colors:** `src/styles.css` (theme tokens at the top)

## Write a blog post

Add a Markdown file to `src/posts/`. The file name becomes the URL (`my-post.md` → `/blog/my-post`).

```md
---
title: My new post
date: 2026-12-20
description: One-line summary shown in the list
tags: react, typescript
draft: false
---

Your content in **Markdown** (tables, code blocks and task lists supported).
```

Posts with `draft: true` show only in `npm run dev`, not in the production build.

## Deploy

Works on Vercel or Netlify out of the box (`vercel.json` and `public/_redirects` handle `/blog/...` routes on refresh).
Build command `npm run build`, output folder `dist`.
