# Introduction

Panchanga: is a site with javascript animations to show rudimentary model of how celestial bodies were observed from earth to depict time.

# Getting Started

Built with React 19 + TypeScript (Vite), Tailwind CSS + shadcn/ui, Zod, TanStack Router and an HTML5 canvas simulation engine.

All simulations use interactive 3D views: drag to rotate and scroll or pinch to zoom. Use **Expand to full viewport** for a larger view; press Escape or use the exit button to return. The geocentric stars view highlights the current nakshatra on the wheel. The sizes and distances are illustrative, not to scale.

Earth texture: [NASA Blue Marble](https://svs.gsfc.nasa.gov/2915), Scientific Visualization Studio.

```sh
pnpm install
pnpm dev        # start the dev server
pnpm test       # Vitest + React Testing Library
pnpm build      # type-check and produce a static build in dist/
```

TanStack Router uses browser history with clean URLs such as `/geocentric`. Deploy `dist/` at the domain root and configure the host to serve `index.html` for application routes so direct links and refreshes work. Existing `/#/geocentric` links are converted to clean URLs on arrival. Static hosts without SPA fallback, including GitHub Pages, require a different hosting setup.

### Deploying to Netlify

1. Commit and push the application and configuration changes to a Git repository.
2. In Netlify, choose **Add new project** and import that repository and branch.
3. Deploy the project. `netlify.toml` configures Node.js, the `pnpm build` command, the `dist` publish directory, and the SPA rewrite.
4. Open a simulation URL such as `/nakshatra` directly and refresh it to verify routing.

## Project structure

```
src/
  app/             TanStack Router tree (/ and /$sceneId) and nav items
  components/
    layout/        top bar, nav menu, sections, route error / not found
    ui/            shadcn/ui primitives
  features/
    tithi/         Zod schema, the 30 tithis, tithiForAngle(), table + card
    nakshatra/     Zod schema, the 27 nakshatras, table
    temple/        Vidyashankara temple reveal
    simulation/
      engine/      framework-free canvas engine (geometry, bodies, drawing, image preload)
      scenes/      heliocentric, geocentric, nakshatra, planets scene definitions
      hooks/       useSimulation: owns the tick loop, keeps the engine in a ref
      components/  SimulationView, SimulationControls
  lib/             config (typed env/asset URLs) and cn()
  routes/          HomePage, SimulationPage
public/images/     static image assets
```

### Adding a simulation

Create a `SceneDefinition` in `src/features/simulation/scenes/` and add it to `SCENES` in `scenes/index.ts`. The `/$sceneId` route resolves it in its loader (unknown ids throw `notFound()`), and the nav link is generated from it.

## Known limitations

- The geocentric stars view uses average motions for the 27.3-day sidereal and 29.5-day synodic lunar cycles. It is a simplified, Earth-centered illustration: the globe stays fixed, sizes and distances are not to scale, and the wheel is not a map of actual star positions.
- The nakshatra label follows the Moon's position on the illustrated wheel; the simulation does not use astronomical ephemeris data and does not show the current sky or panchanga.

## Learn More

Reach out to me if you have questions: kpradeeprao@gmail.com
