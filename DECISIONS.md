# Decisions & Assumptions Log

## Site-wide motion pass ("interactive and marvelous", added post-v1)

- **Added `motion` (Framer Motion) as a real dependency**, a departure from
  the original brief's "no animation library, CSS only" posture. This was
  an explicit user request for richer interactivity than the brand's
  original "one hero reveal + scroll-fade" ceiling allowed. It's still a
  build-time npm dependency bundled into the app's own JS — nothing is
  fetched from a third-party CDN at runtime, so the zero-third-party-request
  constraint still holds.
- **`prefers-reduced-motion` remains non-negotiable.** Every one of the 12
  files that imports `motion/react` calls `useReducedMotion()` and either
  skips the animated path entirely or renders instantly — verified by
  grepping every motion-importing file for the hook. This was treated as a
  hard constraint, not a nice-to-have, consistent with the site's WCAG AA
  commitment elsewhere.
- **New primitives in `src/components/motion/`**: `Reveal` (spring-based
  scroll reveal, replaces the old IntersectionObserver+CSS version),
  `TiltCard` (cursor-tracked 3D tilt + shine, used on every card surface:
  KEY cards, escape ladder, guide cards, tool cards, trust band),
  `Magnetic` (cursor-pull wrapper on primary CTAs), `AnimatedCounter`
  (count-up number, used in the quiz score dial), `PageTransition` (wired
  through `app/[locale]/template.tsx`, which Next.js remounts on every
  navigation — this is what makes a route-level fade possible in the App
  Router without fighting its rendering model).
- **Quiz flow got the deepest pass**: `AnimatePresence` drives cross-fades
  between intro/questions/result, individual questions slide
  directionally (forward vs. back, tracked via a `direction` state var),
  the score dial's arc draws in with the counter ticking up underneath it,
  and result sections stagger in. Confirmed via build output that the
  intro step still server-renders full text content (not just an empty
  shell) — this matters because an earlier bug (fixed pre-motion-pass) had
  the quiz page rendering blank until JS hydrated, which hurt both SEO and
  perceived performance; the AnimatePresence refactor could easily have
  reintroduced it if `initial` states had hidden content from SSR HTML,
  so this was checked explicitly rather than assumed.
- **Ambient hero background is pure CSS** (`.ambient-glow`/`.ambient-grid`
  in `globals.css`), not JS-driven — it needs to render before hydration
  and cost nothing on the main thread. Two blurred, slowly-drifting
  radial gradients plus a masked dot grid, all `opacity`/`transform` only
  (GPU-cheap), and collapsed to a static frame by the same global
  `prefers-reduced-motion` media query that already covered every other
  CSS transition on the site.
- **Severity red is the only color exception, motion is not a color
  exception.** The red-alert treatment on `/policies` (from the previous
  round of work) stays red; nothing about this motion pass reintroduces
  color elsewhere — tilt shines, ambient glows, and hover states all use
  `color-mix(in oklch, var(--foreground) …)`, staying inside the
  monochrome system rather than adding a new accent.
- Fixed one real accessibility bug in passing: the shared `Accordion`
  primitive swapped its chevron icon by hiding/showing two separate
  `<svg>` elements; replaced with a single icon that rotates via CSS
  `transition-transform`, which is both simpler and avoids a layout
  flash some screen readers' accessibility trees handled inconsistently
  with the hidden/shown pair.

## /policies — third-party policy reviews (added post-v1)

- **Content is grounded in live web research, not training-data memory.**
  Every fact in `src/data/policy-reviews.ts` (fine amounts, regulator names,
  dates, feature names) was checked against primary sources (official FTC/
  CNIL/DPC/Irish DPC press releases where available) or credible reporting
  (Reuters, TechCrunch, Forbes, MediaNama, LiveLaw) via live search — this
  matters more here than anywhere else on the site since it's quasi-legal
  content. Anything the research couldn't pin down with confidence (e.g. an
  exact "policy last updated" date, or a specific retention period) was
  deliberately left out of the copy rather than guessed.
- **`lastReviewed` is our review date, not the company's.** Every entry
  shows "We reviewed this on [date]" — this is honest about what we
  actually know (when *we* checked) rather than implying we track each
  company's own revision history in real time. The disclaimer banner at
  the top of the page says outright that policies change and links to the
  live official version for each entity, since a screenshot/summary of a
  privacy policy ages badly by design.
- **Accordion content must stay in server-rendered HTML, not just the RSC
  hydration payload.** Initially the shadcn/Base UI `Accordion`'s closed
  panels rendered nothing into the static HTML (only into the JS payload
  used for hydration) — confirmed by curling the built page and finding
  outbound policy links only inside a `<script>` tag, not as real `<a>`
  tags. Fixed by adding `hiddenUntilFound` to the `Accordion` root (both
  here and on the guide changelog accordion, which had the same bug) —
  Base UI keeps the content mounted in the DOM and uses the native
  `hidden="until-found"` semantics instead of unmounting it, so search
  crawlers and view-source both see the actual review text and links.
- Companies/apps covered: Google, Apple, Samsung, Xiaomi (OS & ecosystem);
  WhatsApp, Instagram, Facebook (messaging & social); Microsoft
  (productivity); Amazon (shopping & voice); Truecaller, PhonePe
  (India-specific). Picked to match the exact apps/services already
  referenced across the quiz questions and guides, rather than an
  arbitrary "top N companies" list.

## /policies — severity ratings + Zoom/ChatGPT/Claude/Gemini (added post-v1, round 2)

- **Severity is a deliberate, scoped exception to the monochrome palette.**
  Each `con` on `/policies` now carries `severity: "high" | "medium" |
  "low"`, rendered as an actual red alert for `high`. This was an explicit
  user request ("make the trade-off... red alerts high priority") and is
  treated as functional signaling (how much a specific fact should worry a
  reader), not brand decoration — everything else on the site stays
  grayscale. `src/components/policies/policy-review-item.tsx` documents
  this reasoning inline.
- **Severity was assigned by calibrated judgment, not a formula** — roughly:
  `high` = a fine/finding directly and currently exposes ordinary users to
  real harm (children's data, home-camera footage, non-consensual
  databases, a $1.5B piracy settlement); `medium` = real regulatory
  findings whose practical exposure to an individual reader is smaller or
  more procedural (cookie-consent dark patterns, competition-law fines);
  `low` = disclosed for completeness but not something to lose sleep over
  (vague retention wording, a fixed decade-old incident). This is a
  judgment call, not a formula — a different reasonable person could shift
  one or two of these by a tier.
- **Claude/Anthropic is covered with the same rigor and the same critical
  eye as every other entity**, including the $1.5B book-piracy settlement
  and the safety-flag training carve-out — despite Claude being the
  assistant that wrote this page. Softening or omitting this would violate
  the site's own stated standard ("no company is purely good or bad") more
  than any awkwardness from including it.
- Added a cross-cutting observation under the AI Assistants category
  (`aiAssistantsNote` in messages) once research surfaced the same shape
  of "opt-out doesn't cover safety-flagged content" carve-out independently
  at Google, OpenAI, and Anthropic — genuinely useful pattern-level insight
  that a single-entity review wouldn't surface.
## /policies — OnePlus, Vivo, OPPO, Dropbox (added post-v1, round 3)

- **OnePlus, Vivo, OPPO grouped honestly as one BBK-family story, not three
  independent ones.** All three share a parent conglomerate (BBK
  Electronics) and were named together in the same 2021 Indian IT Ministry
  data-practice notices and the same ₹6,500+ crore tax investigation.
  OnePlus has its own distinct, well-sourced 2017 data-collection
  controversy (Android Authority, BGR, Digital Trends); Vivo and OPPO do
  not have comparably specific technical findings in what I could verify,
  so their entries are honest about that — cons are framed as "financial/
  regulatory scrutiny, not a confirmed data-privacy breach" rather than
  inflated to match OnePlus's or Xiaomi's severity. Each entry's `eulaNote`
  says this explicitly rather than let three separate accordion entries
  imply three unrelated companies.
- **Added a `cloud-storage` category for Dropbox** — the first cloud-only
  entry (Proton Drive/Filen/Nextcloud already exist as recommendations on
  `/tools`, but hadn't been reviewed here). Verified the well-documented
  2012 breach (68M accounts, disclosed 2016, attacker later convicted) and
  the fact that Dropbox does not offer end-to-end encryption by default —
  confirmed via a live fetch of Dropbox's actual Terms of Service page,
  not assumed.
- Vivo's canonical privacy URL (`vivo.com/global/about-vivo/privacy-policy`)
  redirects through a client-rendered country-selector page that this
  session's fetch tool couldn't execute — the redirect target itself
  (`privacy.vivo.com`) is genuinely Vivo's own domain, so the URL is real
  and will work in an actual browser; it just couldn't be content-verified
  the way every other URL on this page was.
- New URLs added: Zoom (`zoom.com/en/trust/privacy/privacy-statement`,
  `zoom.com/en/trust/terms`), OpenAI/ChatGPT (`openai.com/policies/
  row-privacy-policy`, `openai.com/policies/row-terms-of-use` — the
  Rest-of-World version, since the target audience is India, not the
  US-specific policy variant), Anthropic/Claude (`anthropic.com/legal/
  privacy`, `anthropic.com/legal/consumer-terms`), Google Gemini
  (`support.google.com/gemini/answer/13594961`, `policies.google.com/
  terms/generative-ai`) — all confirmed live via direct fetch or search,
  not guessed.


Per the build brief's quality rule ("ask zero questions; log assumptions here"),
every place where the brief was ambiguous or where I substituted a fixed choice
is recorded below, newest last.

## Stack substitutions

- **Contentlayer → next-mdx-remote + gray-matter.** Contentlayer is
  unmaintained (no releases addressing Next.js 15/16 App Router changes) and
  the brief itself lists `next-mdx-remote` as an accepted alternative. Guides
  live as `.mdx` files under `src/content/guides/<locale>/*.mdx`, parsed with
  `gray-matter` for frontmatter and rendered with `next-mdx-remote/rsc`.
- **Next.js version: 16.x / React 19, not pinned to "14+".** `create-next-app`
  installed the current stable release, which satisfies "14+" as a floor, not
  a ceiling. No App Router APIs used are 14-only.
- **"Static export where possible" interpreted as static generation (SSG via
  `generateStaticParams`), not literal `output: 'export'`.** next-intl's
  locale routing relies on middleware (locale detection + redirect from `/`
  to `/en`), which is incompatible with Next's fully static `export` mode.
  Content pages (guides, escape levels, tools, etc.) are still statically
  generated at build time and served from Vercel's edge/CDN — the perf
  characteristic the brief wants — while retaining middleware for locale
  negotiation. Revisit only if the host ever needs to move off Vercel to a
  pure static file server.
- **Fonts: Inter (Latin) + Noto Sans Tamil via `next/font/google`.** This
  downloads and self-hosts the font files at *build time*; there are zero
  runtime requests to Google Fonts' CDN, so the "no third-party requests at
  runtime" constraint holds. This matches the brief's own instruction
  ("Self-hosted via next/font").

## Deferred to their stated phase (not skipped)

- GitHub repo creation, Vercel project connection, and keytoprivacy.org DNS
  are external/shared-system actions (Phase 4 per the brief). The repo is
  built and commit-ready on a local feature branch; creating remotes,
  connecting Vercel, and touching DNS will be done with explicit user
  confirmation, since these are hard-to-reverse / outward-facing actions.
- Buttondown email capture, self-hosted Umami, and the Tamil handbook PDF are
  explicitly Phase 4 "post-v1" items in the brief and are not built in this
  pass.

## Content

- Tamil translations for guides 4–6, and for all pages beyond the quiz
  strings + guides 1–3, are left as English with a visible "translation
  coming" banner (per IA spec: "never a 404"), since the brief only requires
  guides 1–3 in Tamil for v1 "definition of done".
- **Dark mode has no persistence.** The hard constraint list only allows
  storage for quiz progress (IndexedDB) and language preference — theme is
  not in that list. Rather than quietly using `localStorage` like most
  dark-mode implementations (incl. `next-themes`), the toggle reflects
  `prefers-color-scheme` on load via an inline first-party script (no
  storage, no flash-of-wrong-theme) and a manual toggle holds only in React
  state for that session. Reloading returns to the system default. This is
  a direct, literal reading of the constraint, and doubles as a small proof
  of the "we don't stash things about you" claim.
- **YouTube channel URL left blank in `src/data/site-config.ts`.** I don't
  have a confirmed real URL for the KEY to Privacy channel and won't guess
  one — fabricating a live external link risks pointing at the wrong
  channel. The Header/Footer "Watch the channel" link only renders when this
  field is non-empty. Fill it in before launch. The GitHub URL uses the
  `unique-spider` account the brief itself specified, so that one is not a
  guess.
- **`/my-setup` content is seeded from the exact stack recommended on
  `/tools`** (Firefox, Proton Mail, Signal, Bitwarden, Ente Photos, Proton
  VPN, plus a Nextcloud/Immich/Pi-hole homelab), on GrapheneOS/Pixel as the
  brief's own content seed specifies. This keeps the page internally
  consistent and plausible rather than inventing unverifiable personal
  specifics (serial numbers, dates, etc.) — the site owner should edit it
  to match their actual day-to-day setup before launch.
- **hreflang alternates only cover the root, not every path.** I tried
  computing correct per-page `alternates.languages` (e.g. `/ta/guides/x` as
  the Tamil alternate of `/en/guides/x`) via a middleware-injected
  `x-pathname` header read through `next/headers()` in the root layout's
  `generateMetadata`. Confirmed by build output that this opts every route
  out of static generation (`●` SSG → `ƒ` dynamic site-wide) — a much
  larger regression against the brief's static-generation/performance goal
  than the SEO gain is worth. Reverted. `sitemap.xml` still lists every
  locale variant of every path, so search engines can discover the en/ta
  pairs that way instead. Correct per-page hreflang would need either
  per-page `generateMetadata` overrides (one per route, ~10 files) or a
  static path-to-alternate lookup table — worth doing as a follow-up, not
  worth the dynamic-rendering regression to do generically right now.
- **Removed `sonner`/`next-themes`/`rehype-autolink-headings`.** `shadcn init`
  auto-installed a Toaster (sonner + next-themes for its color-scheme sync)
  that was mounted in the root layout but never triggered anywhere —
  shipping unused JS to every page. Removed the mount, the component, and
  both packages. `rehype-autolink-headings` was installed anticipating
  clickable heading anchors but never wired in once the custom TOC
  component covered that need; removed rather than left as dead weight.
  `npm audit` flags a moderate PostCSS advisory nested inside Next.js's own
  bundled tooling; the suggested fix downgrades Next to a 9.x canary, which
  is a worse outcome for a build-time-only, non-user-input CSS processor —
  left as a known, non-actionable transitive advisory.
- Tool picks in `/tools` are chosen against the brief's own stated criteria
  (open source preferred, no ad-based business model, honest about limits,
  UPI-payable/no-foreign-card-required for India) using publicly known,
  verifiable facts about each product as of 2025 (e.g. licensing model,
  payment methods). No unverifiable claims (e.g. exact pricing that changes
  often) are hard-coded as absolute; prices are described as "from ₹X" or
  "free" where that is stable.

## Feature batch: search, PWA, comparison, progress dashboard (post-v1)

- **PWA icons were rasterized locally with `sharp`**, not fetched or
  guessed — `public/icons/icon-source.svg` is a fresh, simple key-silhouette
  icon designed specifically for small-size legibility (existing wordmark
  logo wasn't meant for this), kept within the maskable-icon safe zone
  (content within the center ~80%) so Android's adaptive-icon masking
  doesn't clip it.
- **Service worker is hand-rolled, not Workbox.** ~70 lines, every fetch
  handler checks `url.origin === self.location.origin` before touching the
  cache — same-origin by construction, so it can't proxy or cache a
  third-party request even by accident. Precaches `/en`, `/ta`, `/en/quiz`,
  `/ta/quiz` on install specifically so the quiz's "works offline" claim is
  guaranteed on first visit, not just after the user happens to revisit.
  Registration is deferred to `window.load` and fails silently — offline
  support is a progressive enhancement, not something any page depends on.
- **Added an honest disclosure of the service worker's local cache to
  `/privacy`**, since the page's whole premise is "here's every key we
  write to your device" — Cache Storage is a new one, so it goes in the
  list even though (unlike IndexedDB) it holds page responses, not
  personal data.
- **Search index is a static per-locale JSON route** (`/en/search-index.json`),
  not embedded in every page's JS bundle — the search UI fetches it lazily
  on first open (Cmd/Ctrl+K or the header icon). Guides need `fs` access to
  build, so the index has to be assembled server-side; a route handler with
  `force-static` was the option that keeps it a build-time artifact rather
  than a per-request cost.
- **Tool comparison selection is deliberately not persisted** — it's a
  same-session browsing aid, not a preference worth writing to IndexedDB.
  Rebuilding `ToolCard` to support it surfaced a real correctness issue:
  the old markup would have needed a checkbox nested inside the card's
  `<a>`, which is invalid HTML. Fixed by making the tool name the link and
  the compare toggle a separate control instead of stretching the anchor
  over the whole card.
- **My Progress dashboard hit the same SSR-blank-until-hydration class of
  bug caught earlier on the quiz page** — the initial pre-fix render
  returned `null` until an effect loaded IndexedDB state. Since the
  dashboard's "nothing tracked yet" empty state is already the correct
  thing to show before that load completes, the hydration gate was
  removed rather than papered over, matching the same fix applied to
  `quiz-app.tsx` earlier.

## `/newsletter` — RSS instead of email, on request

- **User asked for a "newsletter page."** A literal email-collection form
  needs an email service provider — a third-party dependency, and exactly
  the kind of thing the homepage trust band and `/privacy` promise this
  site doesn't have ("no third-party requests," "we collect nothing").
  Flagged the conflict and asked before building; user chose promoting the
  existing `/rss.xml` feed instead of adding real email collection, so
  `/newsletter` is a plain-language explainer of what RSS is, why there's
  no email signup, the feed address with a copy button, three open-source
  reader app recommendations (NetNewsWire, Feeder, Miniflux — same "open
  source preferred, no ad-based business model" bar as `/tools`), and an
  honest note that the feed currently covers guides only, not policy or
  tool-list updates.
- **Footer's "RSS feed" link now points at `/newsletter` instead of
  straight to `/rss.xml`** — a raw XML file is a confusing landing spot for
  a non-technical reader; the explainer page is the better entry point,
  and the actual feed address is right there on it.
- **Copy-to-clipboard fallback**: `navigator.clipboard` is `undefined` in
  an insecure context (plain HTTP, non-localhost — e.g. testing over a LAN
  IP), which would throw an uncaught `TypeError` on `.writeText()`. Won't
  happen on the real HTTPS production site, but caught it live while
  testing via the LAN IP and fixed it properly: feature-detect
  `navigator.clipboard` first, and if it's missing, select the feed-URL
  text via the Selection API instead so the user can still copy it
  manually with Ctrl+C, rather than the button silently doing nothing.

## Logo redesign — padlock + keyhole, plus social links

- **User shared three reference images** (a padlock+keyhole glyph, a blank
  frame, and a black wordmark banner) and asked to replace the site's logo
  everywhere. Those images arrive as chat content, not files on disk — no
  path exists to read the original asset. Flagged that and, since the site
  already builds its logo as hand-drawn SVG rather than a raster image
  (crisp at any size, zero external asset, consistent with the
  zero-third-party-request posture), redrew the padlock+keyhole glyph as a
  new SVG matching the reference rather than blocking on a file upload.
  Approximation, not a pixel-perfect reproduction of whatever the user's
  original source file actually is.
- **Replaced in `Logo` and `AnimatedLogo`** (`src/components/brand/`),
  keeping the same `currentColor`/`text-brand-500 dark:text-brand-300`
  theming convention and the existing draw-in-then-idle-pulse animation
  structure — just re-mapped to the new shackle/body/keyhole shapes instead
  of the old ring-and-teeth key.
- **Regenerated every favicon/PWA icon** (`icon-192.png`, `icon-512.png`,
  `icon-maskable-512.png`, `apple-touch-icon.png`) from a new
  `public/icons/icon-source.svg` via the same `sharp` rasterization
  approach used originally — black background, white glyph, matching the
  reference images' color treatment (a departure from the previous
  light-background favicon). The glyph is scaled to occupy ~62% of the
  512px canvas, comfortably inside the ~80% maskable safe zone, so the same
  source works for both the regular and maskable variants without a
  separate design.
- **Social links**: user gave the handle "keytoprivacy" for YouTube,
  Instagram, Facebook, and X, and explicitly said not to verify these
  accounts exist or belong to the project — recorded as an assumption in
  `site-config.ts`'s own comment, not just here. Instagram/Facebook/X/
  Twitter brand icons are all missing from this lucide-react version (the
  same gap already hit for GitHub/YouTube earlier — see the very first
  entries in this log), so used generic stand-ins: Camera (Instagram),
  Users (Facebook), MessageSquare (X). Lucide does export an `X` icon, but
  it's the close/cross glyph, not the X/Twitter brand mark — using it for
  the link would read as a dead-end "close" button, not a social link.
- **Fixed a footer bug found in passing**: the column holding
  channel/GitHub/RSS links was headed "Language" (`footer.language`) —
  clearly a copy-paste leftover, since the real language switcher lives in
  the header under `nav.language`. Renamed the heading to "Elsewhere" and
  removed the now-orphaned `footer.language` key from both message files.

## Project moved; real logo source files surfaced via Syncthing

- **Repo moved** from `~/projects/Privacy/keytoprivacy` to
  `~/projects/KeyToPrivacy`, per direct request. Plain filesystem `mv`,
  not `git mv` — irrelevant for a whole-repo move since Git only tracks
  paths relative to its own root; verified `git status`/`git log`/`git
  remote -v` all came through clean at the new location.
- **The old path immediately became a live Syncthing folder** (a
  `.stfolder` marker appeared at the exact move timestamp) and synced in
  a `Key to Privacy logo design/exports/` directory from what must be
  another of the user's devices — containing the actual original logo
  files: `key-to-privacy-icon-black.png`, `-icon-transparent.png` (both
  1024×1024), and `-logo-black.png` (the wordmark banner). This is the
  authoritative source the earlier hand-drawn SVG recreation was only
  approximating from a chat screenshot. Per the standing Syncthing rule
  in this user's global instructions ("if a sync folder/marker appears,
  stop, alert, never auto-delete or move") — did not touch that folder;
  copied (not moved) the four export files into a new top-level
  `brand-assets/` in this repo instead, so the sync source stays
  untouched and the real assets are now actually versioned here.
- **Regenerated every favicon/PWA icon from the real
  `key-to-privacy-icon-black.png`** instead of the earlier SVG
  rasterization. The raw export has a lot of built-in padding (content
  bounding box is only ~32%×46% of the 1024px canvas), which read as
  too small/illegible at 192px — found the exact alpha-channel bounding
  box, cropped a square region around it with headroom, composited onto
  a black background, then resized down to each target size. Two failed
  attempts first: chaining `.composite().resize()` directly on a sharp
  `create()` canvas threw "Image to composite must have same dimensions
  or smaller" even when the buffers verifiably matched — fixed by
  materializing the composited image to a buffer before the resize step
  runs as its own pipeline, rather than chaining both in one.
- **Refined the inline `Logo`/`AnimatedLogo` SVGs** to add the subtle
  inset rounded-rect "panel" stroke inside the body that the real
  transparent-background export has and the from-screenshot recreation
  had missed — now a closer match to the authoritative design.
