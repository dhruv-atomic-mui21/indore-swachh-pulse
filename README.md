# SwachhPulse Indore

Clean Urban Infrastructure platform for Indore & Madhya Pradesh: 6-bin citizen waste segregation gamification paired with AI-assisted smart tipper collection route optimization.

## Architecture & Modules

```text
React 19 + TypeScript + Vite SPA (src/)
 ├── src/App.tsx                            — Workspace switcher, Swachh Coins & streak state
 ├── src/components/CitizenGamification.tsx — 6-bin segregation simulator, QR ID, leaderboard & rewards
 ├── src/components/CollectionOptimization.tsx — SVG ward/smart-bin map, static vs AI route toggle, fleet dispatch
 └── src/data/indoreData.ts                 — Simulated IMC wards, smart-bin telemetry, fleet & reward catalog
```

## Core Specifications
- **Citizen Gamification ([CitizenGamification.tsx](src/components/CitizenGamification.tsx))**:
  - Interactive 6-bin source segregation simulator (Wet, Dry, Plastic, E-Waste, Sanitary, Domestic Hazardous) with simulated Edge-AI waste classification.
  - Household QR verification (`IND-W46-0402`), Swachh Coins & daily streak tracking, Indore Municipal Corporation (IMC) Ward Leaderboard, and civic/MSME reward redemption.
- **IMC Collection Ops ([CollectionOptimization.tsx](src/components/CollectionOptimization.tsx))**:
  - Interactive SVG ward & smart-bin telemetry map covering Rajwada, 56 Dukan, Vijay Nagar, Bhawarkuan, Sudama Nagar, and Scheme 78 routing to the Devguradia Bio-CNG Hub.
  - Static vs. AI Dynamic Route toggle (skips bins `<35%` fill, prioritizes `>=80%` fill), festival/event surge simulation, and one-click tipper van dispatch.
- **Data Layer ([indoreData.ts](src/data/indoreData.ts))**: Simulated IMC ward, fleet, bin sensor, and reward datasets.

## Screenshots

| Citizen 6-Bin Gamification | IMC Smart Collection Ops |
|---|---|
| ![Citizen Gamification](media/01_citizen_gamification.png) | ![IMC Collection Ops](media/02_imc_collection_ops.png) |

## Tech Stack
- **Frontend**: React `19.3.1`, TypeScript `7.0.2`, Vite `8.4.0`, `lucide-react`
- **Deployment**: `vercel.json`

## Quick Start

```bash
git clone https://github.com/dhruv-atomic-mui21/indore-swachh-pulse.git
cd indore-swachh-pulse
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Artifacts
- Presentation Deck: [SwachhPulse_Indore_Submission_Deck.pptx](docs/SwachhPulse_Indore_Submission_Deck.pptx)
