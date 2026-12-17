# Introduction

Panchanga: is a site with javascript animations to show rudimentary model of how celestial bodies were observed from earth to depict time.

# Getting Started

Built with React 19 + TypeScript (Vite), Tailwind CSS + shadcn/ui, Zod, TanStack Router and an HTML5 canvas simulation engine.

```sh
pnpm install
pnpm dev        # start the dev server
pnpm test       # Vitest + React Testing Library
pnpm build      # type-check and produce a static build in dist/
```

The build uses a relative base and hash routing (`#/geocentric`), so `dist/` can be served from any static host or sub-path (e.g. GitHub Pages) without rewrite rules.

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

- The nakshatra scene labels the current nakshatra with `floor(elongation / 12°)`, carried over from the original site. That isn't astronomically meaningful, and it shows no label for elongations ≥ 324°.

## Learn More

Reach out to me if you have questions: kpradeeprao@gmail.com
