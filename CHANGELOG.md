# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.1] - 2026-12-23

### Added
- Docker image published to GitHub Container Registry (`ghcr.io/patel230/portfolio`) on version tags, with a matching CI workflow

### Fixed
- `docker-compose.yml` port mapping: the container listens on port 80, not 4173

## [0.5.0] - 2026-12-23

### Added
- Lean Prover in the founder strip, About, Experience, Creations and search (it was removed in 0.3.0 as not a personal project)
- Each name in the founder strip now says what it does, in even rows at every screen width
- Git hooks that check staged code and keep AI co-author lines out of commits, with a matching CI check
- `npm run check` runs every quick check at once
- Lean Prover on the résumé
- A "not found" page that answers with a real 404, where anything missing used to show the homepage
- `www.lakshmanp.com` goes to `lakshmanp.com`
- A weekly job that publishes the site after the GitHub stats refresh, off until its Cloudflare secrets are set

### Changed
- Phone text is no longer scaled down: body copy is 15–17px and labels are at least 12px
- Larger tap targets for menus, product buttons, footer links and GitHub card links
- Quick Links and Top Languages sit side by side in the GitHub section, and the stat cards use the site's lilac
- Phone cards for open source work and the site stack put the name above the description
- Lint and formatting checks cover the whole repository, and lint warnings fail them
- Vue and the test tools are on patched versions with no known advisories, and CI fails on high-severity ones
- The weekly GitHub stats refresh opens a pull request that merges once CI passes, because `main` no longer takes direct pushes

### Fixed
- Following a link from far down a page opens the next page at its top instead of gliding up to it
- Going back or reloading returns to the place you left
- Links to a homepage section, such as Contact, land on that section from any page
- New GitHub stat pictures show as soon as the site is published, instead of up to a day later
- Pages still open from a tab that was already open when a new version was published
- Cloudflare Web Analytics is allowed to run, after the security policy had been blocking it
- Project thumbnails no longer cover their text on phones and tablets
- Seventeen misdrawn icons, including the ones for RiverRaftLabs and Vaultly
- "Visit RiverRaftLabs" and the project status badges are readable in the dark theme
- The browser bar and loading screen match the chosen theme, and follow a change made in another tab
- The navigation highlights Projects while the gallery is on screen, stays right after a jump down the page, and shows Ctrl K outside macOS
- Focus outlines follow the shape of round buttons, and the loading spinner respects reduced motion
- Navigation labels and blog chapter numbers line up, and the robot antenna is visible in the dark theme

## [0.4.0] - 2026-12-19

### Added
- Engineering Lab with a local project matcher, interactive case studies, a portfolio terminal and developer setup
- Command palette, downloadable résumé, engineering impact and current projects
- GitHub year summaries with shareable stories and PNG downloads

### Changed
- Redesigned the homepage and project cards with locally hosted Geist fonts and screenshot galleries
- Added swipe and keyboard navigation to the robot carousel, with a timer that pauses while reading

## [0.3.0] - 2026-12-10

### Added
- Reflect, Relay, Trace, Vaultly, Miles, and Duno projects (GrayCodeAI / UseTrace-SI / Growth-Club / GraphDone) with verified live links and stacks
- RiverRaftLabs as parent lab in About, GitHub orgs, Experience, and README
- Creator (Open Source) experience entry for RiverRaftLabs · GraphDone · GrayCodeAI (Nov 2025 – Present)
- `vercel.json` (security headers + SPA rewrites) and nginx-based Docker serving with parity headers
- Scheduled workflow to refresh GitHub stat snapshots weekly (commits back to main)
- Tests for galleryImages, motion, useTypingEffect, and useFocusTrap; working coverage gate (V8 thresholds in `vitest.config.js`)
- Dependabot config; CI hardening (permissions, concurrency, SHA-pinned actions, critical audit gate)

### Changed
- Unified role/title to "Full Stack AI Engineer" (meta description ≤160 chars, JSON-LD, manifest, Hero, About)
- GraphDone restored as Live with graphdone.com link and MCP/Cloudflare stack; TaskDone corrected to In Development (no live site)
- Tracker stack corrected to React + Hono + Cloudflare Workers/D1
- `package.json` is the single version source (0.3.0); README badge and `SECURITY.md` supported versions synced
- GitHub stats snapshots decoupled from build (removed network `prebuild` fetch)
- `checkJs` enabled for the whole `src/` tree (`noImplicitAny` off); typecheck now checks all JS/Vue

### Fixed
- Removed Lean Prover entry (not a personal project); removed dead org links (Graphly-AI, Valpatel)
- Fixed contributions links to upstream (Kilo-Org/kilocode, simstudioai/sim, fundamental-research-labs/langdag)
- `lakshman.jpg` was PNG data under a `.jpg` name — re-encoded as a real JPEG
- Removed the unused Inter font download from every visitor
- CSP strengthened (`object-src`/`base-uri`/`form-action`/`upgrade-insecure-requests`) with a `/github/*.svg` script lock-down; dropped 1-year immutable caching from un-hashed public images
- `sanitizeSvg` now strips script elements, event handlers, and `javascript:` URLs from third-party stat SVGs
- Production builds keep `console.error`/`warn` (drop only log/debug/info)
- Docs drift: dev port 3686, Node >=22, canonical URL lakshmanp.com, Blog/PWA removed from the future list
- Employer name corrected to Enlume Inc

### Removed
- Dead code: duplicate visitor-counter Worker (`workers/`), unused `/api/count` function, dead barrel files (`src/views/index.js`, `src/data/index.js`), `unregisterServiceWorker` helper, orphan `check-server.sh`

## [0.2.0] - 2026-06-07

### Added
- GrayCodeAI - A place for humans and AI agents to build together

### Changed
- Removed GraphDone live link (site down)

## [2.0.2] - 2026-03-24

### Added
- Growth - Personal growth tracker with habit building and analytics
- MindShift - Book summary platform with 1000+ titles
- Iterate - Self-evolving coding agent
- GATE And Tech - Exam preparation platform
- Herm and LangDAG open source contributions
- Screenshot capture script using Puppeteer

## [2.0.1] - 2026-02-07

### Enhanced
- Gallery thumbnail strip with smooth scroll-to-view behavior
- Scroll snapping for precise thumbnail navigation on all devices
- Responsive thumbnail sizing for tablet, iPad, and mobile

## [2.0.0] - 2026-02-07

### Added
- Comprehensive responsive design for all devices
- Documentation folder with setup, deployment, and contribution guides
- Portfolio Stack section showing tech stack used to build the portfolio

### Changed
- Moved CONTRIBUTING.md and CHANGELOG.md to root for better visibility

### Fixed
- Cursor position in typing animation (now stays inline)
- Mobile menu positioning (now properly below navbar)
- Profile picture centering on mobile devices
- Mobile menu height calculation

## [1.0.0] - 2026-02-04

### Added
- **Hero Section** with typing animation effect
- **About Section** with personal info and education
- **Skills Section** with categorized technologies
- **Projects Section** featuring 6 highlighted projects
- **Open Source Section** showcasing Kilo and Sim Studio contributions
- **GitHub Stats Section** with stats card and quick links
- **Portfolio Stack Section** displaying build technologies
- **Contact Section** with 6 contact methods
- **Footer** with attribution
- **404 Page** for unknown routes
- **Mobile Navigation** with hamburger menu
- **Scroll to Top** button
- **Dark Theme** with amber accent color
- **Responsive Design** for mobile, tablet, and desktop
- **Accessibility Features**:
  - Semantic HTML5
  - ARIA labels
  - Keyboard navigation
  - Skip to content link
  - Reduced motion support
- **SEO Optimization**:
  - Meta tags
  - Open Graph tags
  - Twitter Cards
  - Structured data (JSON-LD)
  - Canonical URLs
- **PWA Features**:
  - Manifest.json
  - Service Worker
  - Icons for all platforms

### Tech Stack
- Vue 3 with Composition API
- Vue Router 4
- Vite (build tool)
- TypeScript
- Custom CSS (no framework)
- Vitest (testing)
- ESLint + Prettier

### Design Decisions
- Minimal dependencies for performance
- CSS variables for theming
- Scoped styles in components
- Mobile-first responsive approach
- Lazy loading for images

## Roadmap

### Planned
- [ ] Dark/Light mode toggle
- [x] Blog section (Journey view; HTML posts in `src/data/posts.js`)
- [ ] i18n internationalization
- [ ] Privacy-focused analytics
- [ ] RSS feed
- [x] Sitemap (static `public/sitemap.xml`)
- [ ] Improved accessibility (WCAG 2.1 AA)
- [ ] More animations (optional)
- [ ] Case study pages for projects

### Under Consideration
- [ ] CMS integration (Strapi/Contentful)
- [ ] Backend for contact form
- [ ] Newsletter signup
- [ ] Project filtering/search
- [ ] Tags system

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 1.0.0 | 2026-02-04 | Initial release |

---

## How to Update This Changelog

When making changes:

1. Add to `[Unreleased]` section during development
2. Move to version section when releasing
3. Follow categories:
   - `Added` - New features
   - `Changed` - Changes to existing functionality
   - `Deprecated` - Soon-to-be removed features
   - `Removed` - Removed features
   - `Fixed` - Bug fixes
   - `Security` - Security improvements

Example:
```markdown
### Added
- New feature X

### Fixed
- Bug in feature Y
```
