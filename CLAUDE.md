> Cross-project context: `C:\Users\My PC\projects\INDEX.md` (project registry) and `C:\Users\My PC\projects\my-projects-wiki\` (Mark's brain; start at `_CLAUDE.md`).
> Product project (Mark's personal site). Work runs from the [playbook index](../../playbooks/README.md); audits through `/senior-dev`, visuals and copy through the craft stack (Design Principles, the lessons playbook and the `unslop` check).

# Mark Portfolio

File portfolio reviews under **Personal / Mark Portfolio**, including reviews of client
work showcased on the site. Leave the review undated unless Mark sets a deadline.
For a handoff, follow [Mark's output rules](<../../my-projects-wiki/Work/Output Rules.md>).
Use the current working tree and the [brand application plan](<../personal-brand/apply/2026-11-28-apply-plan.md#portfolio>)
to identify what needs review. For example, when copy and screenshots are ready,
lead with “Review the revised portfolio copy and screenshots.” Follow it with a link
to the verified preview or the changed files under `src/` and `images/`.
Track publishing as a separate decision.

Mark Alejandro's personal portfolio site — showcases his projects (Imagine SD, MedsPLUS, AIRA skill, etc.).

## Stack

- React 18 (JSX) — single-page app
- **No build step.** React + ReactDOM load as UMD bundles from the unpkg CDN, and
  `@babel/standalone` transpiles the `src/*.jsx` files in the browser at runtime via
  `<script type="text/babel">` tags. There is no `package.json`, no bundler, no
  TypeScript, and no Tailwind in this repo.
- Deployed to Vercel as raw static files — `vercel.json` is `{"buildCommand": null,
  "outputDirectory": ".", "framework": null}`
- Repo: `github.com/MarkAl0324/mark-portfolio` (origin configured)

> ⚠ This was previously documented as "Vite build". That was wrong and had propagated
> into the wiki and the Eudomia briefs. Any change here must work without a build step —
> adding one would break the `buildCommand: null` deploy.

## Brand

Follows Mark's personal brand v1 (`ventures/personal-brand/`, wiki `Brands/Personal Brand.md`),
applied 2026-11-28: Cobalt accent on 3 things per view at most, tinted neutrals, Manrope only,
five type sizes, light and dark from the system with a switch in the nav, outlines over shadows,
no decorative arrows or stars.

- `tokens.css` and `icons.svg` are **copies** of `ventures/personal-brand/guideline/tokens.css`
  and `ventures/personal-brand/icons/sprite.svg`. Never edit them here. Re-copy when the brand
  changes.
- Use `<Icon name="..." />` (in `src/components.jsx`) for icons. New icons get drawn in the brand
  pack first, then the sprite is re-copied.
- Colors, sizes, space and motion come from the `--c-*`, `--fs-*`, `--space-*`, `--radius-*` and
  `--dur-*` variables. No hard-coded hex values except the fixed dark stage behind screenshots.

## Status

The published site was checked on 2026-11-23. Review the revised copy and screenshots
on the local `portfolio-revamp` branch. Review and publishing remain separate decisions.
Use the current branch and file diff as evidence for what is ready to review.

2026-12-07: the unslop rebuild (four critique rounds) is staged here, uncommitted, on top of the
Nov 28 brand work. Record of every change and the defaults waiting on Mark's veto:
`_skills/unslop-workspace/iteration-2/live-portfolio/candidate/CHANGES.md`. Backup of the tree
before staging: `_skills/unslop-workspace/iteration-2/live-portfolio/repo-backup-2026-12-07/`.
To undo the staging: `git apply -R --binary` with `candidate/portfolio-candidate.patch`.
Not committed, not deployed. The live site still matches commit c2f0c75.

2026-12-08: Proof-olio mode added for job applications that ban contact details. `/proofolio`
(Vercel rewrite) or `?proof` locally sets `window.PROOF_MODE` in `index.html`, which nulls email,
phone, LinkedIn, city and time zone in `data.jsx`. It also hides the Contact nav link and block and
stops the reels from linking out, because the reels site homepage shows the email. Verified locally
with zero external links. Not deployed.

2026-12-08: motion pass (Mark: "looks really bland"). One language in `src/motion.jsx`, notes at the
top of the `<style>` in `index.html`: hero words rise and the shot tilts in, section titles rise,
work screenshots wipe up, rules draw, result numbers count up, sliding markers under the nav and the
field filter, a reading-progress line, dialog rise and sink, gallery slides, circular theme switch.
All once-only, off under reduced motion, everything shown in print. Checked in headless Chromium
(frames, mobile 390px, reduced motion). Not deployed.

2026-12-08: headline, name, contact, logos, Workflows section (Mark's request). Headline is
"Messy processes in. / Working systems out." with no AI mention. The name is "Mark Al Alejandro"
everywhere. Contact is removed from `data.jsx` itself, since that file is served as-is (copy the
values back from commit 9a704a5 to restore). Tool rows use Simple Icons logos (`images/tools/`, source and
exclusions in its README), monochrome with the brand color on hover. Tools without a usable logo get
lettered tiles. New `WorkflowsSection` in `sections.jsx`: six workflows from Imagine SD, MedsPLUS,
wholesale and Mark's own systems, drawn as animated step flows. Executive-assistant client SOPs are
excluded on purpose (private to that team). The "10 SOPs in my first week" stat in `workflows.proof` was
kept (Mark approved the page 2026-12-08). Checked in headless Chromium, light, dark and 390px. Not deployed.

## Key files

| Path | Purpose |
|---|---|
| `index.html` | Entry |
| `src/app.jsx` | Root app |
| `src/sections.jsx` | Page sections |
| `src/components.jsx` | Shared components |
| `src/data.jsx` | Project/content data |
| `src/tweaks.jsx` | Light and dark switch (replaced the old three-theme Tweaks panel on 2026-11-28) |
| `tokens.css`, `icons.svg` | Brand tokens and icon sprite, copied from `ventures/personal-brand/` |
| `images/` | Project screenshots |
| `vercel.json` | Deploy config |

## For Senior Dev specialists

- **sd-ui / sd-code**: React component structure in `src/`. Content is data-driven via `data.jsx`.
- **sd-deploy**: Vercel deployment; origin remote on GitHub.
- No backend / DB — static SPA.
