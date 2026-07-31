# Graph Report - Bbtesting  (2026-07-07)

## Corpus Check
- 42 files · ~19,885 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 181 nodes · 171 edges · 27 communities (21 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c137ae03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_NavBar.tsx|NavBar.tsx]]
- [[_COMMUNITY_page.tsx|page.tsx]]
- [[_COMMUNITY_compilerOptions|compilerOptions]]
- [[_COMMUNITY_CartContext.tsx|CartContext.tsx]]
- [[_COMMUNITY_devDependencies|devDependencies]]
- [[_COMMUNITY_BounceBack — Recycled Pickleball|BounceBack — Recycled Pickleball]]
- [[_COMMUNITY_dependencies|dependencies]]
- [[_COMMUNITY_page.tsx|page.tsx]]
- [[_COMMUNITY_react-simple-maps.d.ts|react-simple-maps.d.ts]]
- [[_COMMUNITY_route.ts|route.ts]]
- [[_COMMUNITY_route.ts|route.ts]]
- [[_COMMUNITY_TestimonialsSection.tsx|TestimonialsSection.tsx]]
- [[_COMMUNITY_next.config.ts|next.config.ts]]
- [[_COMMUNITY_eslint.config.mjs|eslint.config.mjs]]
- [[_COMMUNITY_supabase.ts|supabase.ts]]
- [[_COMMUNITY_postcss.config.mjs|postcss.config.mjs]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `BounceBack — Recycled Pickleball` - 7 edges
3. `useCart()` - 5 edges
4. `scripts` - 5 edges
5. `Getting Started` - 4 edges
6. `parseAdditionalBins()` - 2 edges
7. `POST()` - 2 edges
8. `isRateLimited()` - 2 edges
9. `POST()` - 2 edges
10. `CartProvider()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `CartDrawer()` --calls--> `useCart()`  [EXTRACTED]
  components/CartDrawer.tsx → components/CartContext.tsx
- `CartIcon()` --calls--> `useCart()`  [EXTRACTED]
  components/CartIcon.tsx → components/CartContext.tsx

## Import Cycles
- None detected.

## Communities (27 total, 6 thin omitted)

### Community 0 - "NavBar.tsx"
Cohesion: 0.09
Nodes (10): milestones, values, benefits, dashboardSections, Tab, User, videos, balls (+2 more)

### Community 1 - "page.tsx"
Cohesion: 0.10
Nodes (7): RecycledRevealSection(), SmoothScroll(), TextRevealSection(), HEADLINE_WORDS, STEPS, balls, WhyChooseSection()

### Community 2 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 3 - "CartContext.tsx"
Cohesion: 0.15
Nodes (11): inter, metadata, CartContext, CartContextValue, CartItem, CartProvider(), useCart(), CartDrawer() (+3 more)

### Community 4 - "devDependencies"
Cohesion: 0.11
Nodes (17): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+9 more)

### Community 5 - "BounceBack — Recycled Pickleball"
Cohesion: 0.15
Nodes (12): BounceBack — Recycled Pickleball, Bouncebacktesting, Bouncebacktesting, Environment Variables, Features, Getting Started, License, Prerequisites (+4 more)

### Community 6 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, framer-motion, next, react, react-dom, react-simple-maps, resend, stripe (+2 more)

### Community 7 - "page.tsx"
Cohesion: 0.29
Nodes (3): Location, LOCATION_DATA, StateData

### Community 8 - "react-simple-maps.d.ts"
Cohesion: 0.29
Nodes (6): AnnotationProps, ComposableMapProps, GeographiesProps, Geography, GeographyProps, MarkerProps

### Community 9 - "route.ts"
Cohesion: 0.67
Nodes (3): isRateLimited(), POST(), rateLimit

## Knowledge Gaps
- **86 isolated node(s):** `values`, `milestones`, `Tab`, `User`, `dashboardSections` (+81 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `devDependencies`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `values`, `milestones`, `Tab` to the rest of the system?**
  _86 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `NavBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10276679841897234 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `CartContext.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._