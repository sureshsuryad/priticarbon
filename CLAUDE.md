@AGENTS.md

# PritiCarbon website rules

## This site's own rules
These win wherever they differ from the sections below.
- Work on a branch. Never push to `main`: it is the live site.
- Keep only four motion moments: the hero photo settling, "Who we help" photos on hover or focus, the services photo that changes on scroll, and the process line drawing.
- Everything else has no entrance animation or, if one is really needed, a 0.5s fade with at most 12px of movement. Never hide content while it waits to animate.
- Tie scroll effects to the scrollbar with `SCRUB` (0.8) from `src/lib/gsap.ts`. Animate only transform and opacity. No parallax on phones.
- The look: white and pale green, white information panels over full-width photos, and lists between thin lines instead of cards. Outfit for headings, Figtree for text; use the type and spacing tokens and the `split` grid in `globals.css`. No cream backgrounds and no repeated "Learn more" links.
- Capitals only in the homepage hero headline. Sentence case everywhere else.
- Few small labels, and numbers only on real sequences.
- Each homepage section has its own layout and its own photo.
- Photos live in `public/images` and are listed in `src/content/photos.ts` with their Unsplash page. Keep the "illustrative (Unsplash)" credit.
- Keep the careful claims: PritiCarbon does not issue, hold or trade credits. Never invent results, clients or company details; leave the bracketed placeholders for the owner.

## 1. Thinking and planning
- **Skill:** `karpathy-guidelines`
- **When:** any complex build, architecture choice or multi-step task.
- Check assumptions first, write a brief plan, keep solutions minimal, and avoid unrequested changes.

## 2. Website design
- **Skills:** `hallmark`, `landing-page-design`
- **When:** creating, redesigning or auditing a page or interface.
- Start from a real visual direction, not a generic AI layout. Keep contrast, mobile layout and typography clean. Use `/hallmark audit` or `/hallmark redesign` when reviewing existing pages.

## 3. Animation and motion checks
- **When:** adding, debugging or reviewing any animation.
- Before finishing, check timing and easing, prevent layout shifts, respect `prefers-reduced-motion`, and confirm nothing breaks on phones or slows the page.

## 4. Writing
- **Skill:** `humanizer`
- **When:** writing or editing website copy or any other prose.
- Remove robotic phrasing and cliches ("delve", "tapestry", "game-changer"). Keep sentences natural, direct and concise.

## Output
- Lead with the answer or the finished thing.
- Do not use coding workflows for pure writing tasks.
