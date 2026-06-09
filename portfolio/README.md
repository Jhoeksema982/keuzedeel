# Portfolio — React + Tailwind CSS

Geanimeerde portfolio-website gebouwd met React en Tailwind CSS. Alle animaties, transities en interacties zijn zelfgebouwd — **nul externe animatie-libraries** (geen Framer Motion, GSAP, AOS, etc.).

Deze README is de **gids voor de examinator**: per leerdoel staat hier waar de code staat, wat het doet, en hoe het aan de meetbare criteria voldoet.

---

## Installeren & starten

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # productie-build
npm run preview  # preview van de build
```

---

## Projectstructuur

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.cjs       ← Leerdoel 1 + 2: plugins, tokens, keyframes
├── postcss.config.js
└── src/
    ├── main.jsx              ← React entrypoint
    ├── App.jsx               ← Leerdoel 1: multi-theme orchestratie
    ├── index.css             ← Leerdoel 2 + 3: component-states, stagger delays
    │
    ├── tokens/
    │   └── themes.js         ← Leerdoel 1: licht/donker token-definities
    │
    ├── plugins/
    │   ├── fluidGrid.cjs     ← Leerdoel 1: Plugin #1 — vloeibaar gridsysteem
    │   └── designTokens.cjs  ← Leerdoel 1: Plugin #2 — design-token utilities
    │
    ├── hooks/
    │   └── useInView.js      ← Leerdoel 2: scroll-triggered animaties
    │
    ├── data/
    │   └── projects.js       ← Projecten, skills, stats, leerdoel-samenvatting
    │
    └── components/
        ├── Nav.jsx           ← Leerdoel 2: shimmer + nav-underline
        ├── Hero.jsx          ← Leerdoel 1 + 2: tokens, fade/slide/float/pulse
        ├── About.jsx         ← Leerdoel 2: scroll-animaties + float-badge
        ├── Contact.jsx       ← Leerdoel 2 + 3: scroll-animaties + hover-states
        ├── Work/
        │   ├── Work.jsx      ← Leerdoel 1 + 3: fluid-grid + filter-chips
        │   └── ProjectCard.jsx ← Leerdoel 2 + 3: fade-in + parent-hover pattern
        ├── Skills/
        │   ├── Skills.jsx    ← Leerdoel 1 + 2 + 3: tokens, skill-bars, hover
        │   └── SkillBar.jsx  ← Leerdoel 2: CSS transition op breedte
        └── ui/
            └── ThemeToggle.jsx ← Leerdoel 1: thema-wissel UI
```

---

## Leerdoel 1 — Geavanceerde Tailwind Architectuur & Custom Plugins

> **Focus:** Tailwind uitbreiden met eigen logica en plugins, in plaats van alleen de standaardconfiguratie te gebruiken.

### Wat is gebouwd?

Een schaalbare Tailwind-architectuur met:
- **Custom CSS-variabelen** voor licht/donker theming
- **Twee zelfgeschreven plugins** via `plugin()` uit `tailwindcss/plugin`
- **Design tokens** op één centrale plek, automatisch omgezet naar utility-classes

### Waar staat het?

| Onderdeel | Bestand | Wat het doet |
|-----------|---------|--------------|
| Config-hub | `tailwind.config.cjs` | Registreert beide plugins, definieert `designTokens`, kleuren via CSS-vars, `darkMode: 'class'` |
| Plugin #1 — Fluid Grid | `src/plugins/fluidGrid.cjs` | Genereert `.fluid-grid-{1..6}` en `.fluid-col-span-{1..6}` met `CSS clamp()` — responsive grid zonder breakpoints |
| Plugin #2 — Design Tokens | `src/plugins/designTokens.cjs` | Leest `theme.extend.designTokens` en genereert `.token-text-*`, `.token-bg-*`, `.token-border-*`, `.token-shadow-*`, `.token-font-*` |
| Token-definities | `src/tokens/themes.js` | Alle kleur-/glow-waarden voor `light` en `dark` als object |
| Thema-injectie | `src/App.jsx` | Roept `applyTheme(theme)` aan → zet CSS-variabelen op `:root` |
| Thema-toggle | `src/components/ui/ThemeToggle.jsx` | Schakelt tussen licht/donker; styling volgt automatisch via vars |

### Hoe werkt het multi-theme systeem?

```
themes.js (bron)  →  applyTheme() in App.jsx  →  CSS-vars op :root
                                                        ↓
tailwind.config.cjs (colors: var(--accent))  →  Tailwind utilities (text-accent, bg-bg-card, …)
                                                        ↓
designTokens.cjs plugin  →  .token-shadow-glow, .token-text-accent, …
```

**Geen dubbele stylesheets.** Eén set Tailwind-classes werkt voor beide thema's omdat alles via variabelen loopt.

### Waar zie je de plugins in JSX?

| Plugin-class | Gebruikt in | Effect |
|--------------|------------|--------|
| `.fluid-grid-4` | `src/components/Work/Work.jsx` | Projectgrid past kolombreedte vloeiend aan |
| `.token-shadow-glow` | `src/components/Hero.jsx` | Glow-shadow op primaire CTA-knop |
| `.token-shadow-glow` | `src/components/Skills/Skills.jsx` | (via leerdoel-kaartjes hover) |

Tailwind-kleuren via vars (niet via plugin, maar wel onderdeel van de architectuur):
- `text-accent`, `bg-bg-card`, `border-frame` — overal in componenten

### Meetbaar — checklist

- [x] Functionerend multi-theme systeem zonder code-herhaling
- [x] Minimaal 2 zelfgeschreven plugins actief in `tailwind.config.cjs`
- [x] Plugins direct toegepast in portfolio-JSX
- [x] Styling grotendeels via Tailwind-classes en CSS-vars (geen `<style>`-tags)

> **Let op:** Enkele `style={{ }}`-attributen worden gebruikt voor **dynamische waarden** (bijv. per-project `accentColor`, `clamp()` font-sizes, gradient-achtergronden). Geen styling-logica zit in inline `@keyframes` of hardcoded kleursets per thema.

---

## Leerdoel 2 — Complexe Component-Animaties & Custom Keyframes via Tailwind

> **Focus:** Vloeiende, betekenisvolle UI-animaties via eigen keyframes en transitions in de Tailwind-configuratie.

### Waar staan de keyframes?

**Centraal in `tailwind.config.cjs` → `theme.extend.keyframes`:**

| Keyframe | Animatie-alias | Beschrijving |
|----------|----------------|--------------|
| `fadeInScale` | `animate-fade-scale` | Fade-in + scale + translateY — entree voor secties en kaarten |
| `slideInLeft` | `animate-slide-left` | Slide van links met fade — sectielabels |
| `floatY` | `animate-float` | Zachte op/neer-beweging (infinite) — decoratieve bollen en badges |
| `pulseDot` | `animate-pulse-dot` | Pulserende stip (infinite) — beschikbaarheidsindicator |
| `shimmer` | `animate-shimmer` | Gradient-shift over tekst (infinite) — logo |
| `revealLine` | `animate-reveal-line` | Horizontale lijn-animatie — gedefinieerd, bruikbaar via alias |
| `wiggle` | `animate-wiggle` | Subtiel wiebel-effect — gedefinieerd in config, klaar voor gebruik |

**Timing-functie:** `transitionTimingFunction.spring` → `cubic-bezier(.22,.68,0,1.2)` — gebruikt in animaties en transitions.

**Stagger delays** in `src/index.css` → `@layer utilities`:
```css
.delay-1 t/m .delay-6   /* oplopende animation-delay voor cascade-effect */
```

### Scroll-triggered animaties

| Bestand | Wat het doet |
|---------|--------------|
| `src/hooks/useInView.js` | `IntersectionObserver` detecteert wanneer een sectie in beeld komt. Animatieklassen worden **pas toegevoegd bij zichtbaarheid** (niet eerder, anders speelt de animatie onzichtbaar af). |
| Alle sectie-componenten | Gebruiken `const [ref, visible] = useInView()` + `${visible ? 'animate-fade-scale delay-2' : 'opacity-0'}` |

### Component → animatie mapping

| Component | Animaties | Bestand |
|-----------|-----------|---------|
| **Hero** | `animate-slide-left`, `animate-fade-scale`, `animate-float`, `animate-pulse-dot` | `src/components/Hero.jsx` |
| **Work** (header) | `animate-slide-left`, `animate-fade-scale` | `src/components/Work/Work.jsx` |
| **ProjectCard** | `animate-fade-scale` + stagger delay per index | `src/components/Work/ProjectCard.jsx` |
| **Skills** (header + kaarten) | `animate-slide-left`, `animate-fade-scale` | `src/components/Skills/Skills.jsx` |
| **SkillBar** | CSS `transition` op `width` (0% → niveau%) | `src/components/Skills/SkillBar.jsx` + `.skill-fill` in `index.css` |
| **About** | `animate-fade-scale`, `animate-slide-left`, `animate-float` | `src/components/About.jsx` |
| **Contact** | `animate-slide-left`, `animate-fade-scale` (stagger) | `src/components/Contact.jsx` |
| **Nav** | `shimmer` op logo, underline-transition op links | `src/components/Nav.jsx` + `.shimmer-text` / `.nav-link` in `index.css` |

### CSS-transitions (geen keyframes, wel motion-taal)

| Class | Bestand | Gebruikt voor |
|-------|---------|---------------|
| `.skill-fill` | `index.css` | Skill-bar vult zich vloeiend bij scroll |
| `.project-card` hover | `index.css` | Kaart tilt omhoog (`hover:-translate-y-1.5` in JSX) + shadow |
| `.filter-chip` | `index.css` | Chip hover-lift en active-state kleur |
| `transition-all duration-200 ease-spring` | Hero-knoppen | CTA hover-lift |

### Meetbaar — checklist

- [x] Minimaal 4 componenten met unieke, zelfgeconfigureerde Tailwind-animaties (Hero, Work, About, Contact, ProjectCard, Skills = 6+)
- [x] Keyframes centraal in `tailwind.config.cjs` — geen inline `@keyframes` in componenten
- [x] Geen externe animatie-libraries
- [x] Animaties draaien op CSS (GPU-vriendelijk: transform + opacity)

### Zo test je de animaties

1. **Hero** — laad de pagina: titel, tekst en knoppen faden/glijden binnen met stagger
2. **Nav** — logo "J." heeft shimmer; hover over Work/Skills/About/Contact voor underline
3. **Work** — scroll naar projecten: kaarten faden in; hover een kaart voor overlay + "Bekijk case →"
4. **Skills** — scroll naar skills: balken vullen zich; leerdoel-kaartjes schuiven bij hover
5. **About** — floating "Plugin API" badge beweegt op/neer
6. **Contact** — e-mail en social links faden in bij scroll

---

## Leerdoel 3 — Complexe UI-Patronen & Variant Modifiers (State Management in CSS)

> **Focus:** Complexe interactieve componenten bouwen met Tailwind state-modifiers en CSS, zonder JavaScript voor puur visuele states.

### Patroon 1 — Parent-hover (projectkaarten)

**Logica:** Een parent-element (`.project-card`) reageert op `:hover`; child-elementen veranderen mee — **zonder React `useState` voor styling**.

| Bestand | Rol |
|---------|-----|
| `src/index.css` | Definieert `.project-card:hover .card-reveal`, `.card-overlay`, `.card-num` |
| `src/components/Work/ProjectCard.jsx` | HTML-structuur met `.card-reveal`, `.card-overlay`, `.card-num` classes |

**Wat gebeurt er bij hover?**

```
.project-card:hover
  ├── .card-overlay   → accent-kleurstrip verschijnt bovenaan
  ├── .card-num       → wordt accent-kleur + scale(1.1)
  └── .card-reveal    → "Bekijk case study →" schuift omhoog en wordt zichtbaar
```

Dit is het **group-hover-concept** (parent state → child styling), geïmplementeerd via de `@layer components` in `index.css` i.p.v. Tailwind's `group`/`group-hover:` utilities — het DOM-principe is identiek.

### Patroon 2 — Filter-chips (logica in JS, styling in CSS)

| Bestand | Rol |
|---------|-----|
| `src/components/Work/Work.jsx` | `useState` bepaalt **welke** filter actief is → voegt `.is-active` class toe |
| `src/index.css` | `.filter-chip`, `.filter-chip:hover:not(.is-active)`, `.filter-chip.is-active` bepalen **hoe** het eruitziet |

React doet alleen data-selectie. Alle visuele veranderingen (kleur, border, hover-lift) lopen via CSS.

### Patroon 3 — Tailwind modifier states in JSX

Directe `hover:` modifiers zonder extra state:

| Component | Modifiers | Effect |
|-----------|-----------|--------|
| `Contact.jsx` | `hover:text-accent`, `hover:border-accent` | E-maillink kleurt bij hover |
| `Contact.jsx` | `hover:text-accent` op social buttons | Social links reageren op hover |
| `Skills.jsx` | `hover:translate-x-1.5`, `hover:border-accent` | Leerdoel-kaartjes schuiven naar rechts |
| `Hero.jsx` | `hover:-translate-y-1`, `hover:border-accent` | CTA-knoppen liften bij hover |
| `ProjectCard.jsx` | `hover:-translate-y-1.5`, `hover:shadow-glow-lg` | Kaart tilt omhoog met glow |
| `Nav.jsx` | `hover:text-ink` | Nav-links veranderen tekstkleur |

### Patroon 4 — Hergebruik van `.project-card` states

`Skills.jsx` gebruikt dezelfde `.project-card` + `.card-num` classes op de leerdoel-kaartjes. De hover-transitions uit `index.css` werken hier ook (nummer kleurt accent bij hover).

### Meetbaar — checklist

- [x] Minimaal 3 complexe componenten met geneste hover-states (ProjectCard, filter-chips, Skills-kaartjes)
- [x] Interacties draaien op CSS transitions (60fps-vriendelijk)
- [x] React `useState` alleen voor **logica** (actieve filter, thema), niet voor visuele hover/animatie-states
- [x] Goede scheiding: DOM-structuur in JSX, visuele states in CSS/Tailwind-classes

---

## Snelle referentie — leerdoel per bestand

| Bestand | L1 | L2 | L3 |
|---------|:--:|:--:|:--:|
| `tailwind.config.cjs` | ✓ | ✓ | |
| `src/plugins/fluidGrid.cjs` | ✓ | | |
| `src/plugins/designTokens.cjs` | ✓ | | |
| `src/tokens/themes.js` | ✓ | | |
| `src/App.jsx` | ✓ | | |
| `src/components/ui/ThemeToggle.jsx` | ✓ | | |
| `src/index.css` | | ✓ | ✓ |
| `src/hooks/useInView.js` | | ✓ | |
| `src/components/Hero.jsx` | ✓ | ✓ | ✓ |
| `src/components/Nav.jsx` | | ✓ | ✓ |
| `src/components/Work/Work.jsx` | ✓ | ✓ | ✓ |
| `src/components/Work/ProjectCard.jsx` | | ✓ | ✓ |
| `src/components/Skills/Skills.jsx` | ✓ | ✓ | ✓ |
| `src/components/Skills/SkillBar.jsx` | | ✓ | |
| `src/components/About.jsx` | | ✓ | |
| `src/components/Contact.jsx` | | ✓ | ✓ |
| `src/data/projects.js` | | | (documentatie in UI) |

---

## Tech stack

| Technologie | Versie | Rol |
|-------------|--------|-----|
| React | 18 | UI-componenten |
| Vite | 5 | Build-tooling |
| Tailwind CSS | 3.4 | Utility-first styling + Plugin API |
| PostCSS + Autoprefixer | — | CSS-verwerking |

---

## Examen-tips voor de presentatie

1. **Start bij `tailwind.config.cjs`** — laat zien hoe plugins en keyframes op één plek leven
2. **Open `fluidGrid.cjs` en `designTokens.cjs`** — leg uit hoe `plugin()` utilities genereert
3. **Toggle het thema** — toon dat alle kleuren meeschakelen zonder dubbele CSS
4. **Scroll door de pagina** — demonstreer scroll-triggered animaties via `useInView`
5. **Hover een projectkaart** — toon parent-hover zonder React re-render voor styling
6. **Klik filter-chips** — toon dat JS alleen `.is-active` zet, CSS de rest doet
