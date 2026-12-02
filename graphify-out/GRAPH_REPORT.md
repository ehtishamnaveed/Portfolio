# Graph Report - Portfolio  (2026-12-02)

## Corpus Check
- 18 files · ~6,941 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 69 nodes · 87 edges · 13 communities (9 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3b8d3d95`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- site.ts
- index.astro
- motion.ts
- scripts
- astro
- tsconfig.json
- package.json
- dependencies
- Contact.astro
- postcss@^8.5.32
- tailwind-merge@^3.7.0
- tailwindcss@^3.4.19

## God Nodes (most connected - your core abstractions)
1. `scripts` - 6 edges
2. `gsap` - 3 edges
3. `lenis` - 3 edges
4. `astro` - 3 edges
5. `@astrojs/tailwind` - 3 edges
6. `experience` - 2 edges
7. `projects` - 2 edges
8. `services` - 2 edges
9. `tailwind-merge@^3.7.0` - 2 edges
10. `tailwind-merge` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (13 total, 4 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.18
Nodes (7): hi, stats, experience, marquee, Project, projects, services

### Community 1 - "index.astro"
Cohesion: 0.20
Nodes (5): tiles, btn, links, menu, Props

### Community 2 - "motion.ts"
Cohesion: 0.29
Nodes (5): gsap@^3.15.0, lenis@^1.3.27, gsap, lenis, mm

### Community 3 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, astro, build, dev, preview, start

### Community 4 - "astro"
Cohesion: 0.40
Nodes (4): astro@^7.4.4, @astrojs/tailwind@^6.0.2, astro, @astrojs/tailwind

### Community 5 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): astro/tsconfigs/strict, compilerOptions, jsx, extends

### Community 6 - "package.json"
Cohesion: 0.50
Nodes (3): description, name, version

### Community 7 - "dependencies"
Cohesion: 0.40
Nodes (5): dependencies, autoprefixer@^10.6.2, clsx@^2.1.1, autoprefixer, clsx

### Community 8 - "Contact.astro"
Cohesion: 0.50
Nodes (3): b, s, contact

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 29 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `gsap` connect `motion.ts` to `package.json`?**
  _High betweenness centrality (0.200) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Why does `lenis` connect `motion.ts` to `package.json`?**
  _High betweenness centrality (0.200) - this node is a cross-community bridge._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._