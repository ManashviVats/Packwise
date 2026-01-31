# PackWise - Smart Packing Assistant

A Progressive Web App (PWA) that helps budget travelers save money on baggage fees and destination shopping by using AI and financial arbitrage calculations.

## Features

- 🛫 **Airline Selection**: Support for 5 major U.S. airlines
- 🌍 **Destination Pricing**: Cost tier system (Budget, Mid, High)
- 📦 **Item Analysis**: Database of 15 common travel items
- 💰 **Weight Tax Engine**: Calculates carry cost vs. destination pricing
- 🤖 **AI Integration**: Optional photo upload with object detection (TensorFlow.js)
- 📱 **PWA**: Fully offline-capable, installable on mobile
- 💾 **Local Storage**: All data stored locally with IndexedDB

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **UI**: Material-UI (MUI)
- **State Management**: Redux Toolkit
- **Database**: IndexedDB (via Dexie.js)
- **ML**: TensorFlow.js + COCO-SSD
- **Build**: Vite
- **PWA**: Workbox

## Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- Windows (or any OS with Node.js support)

### Installation

```bash
# Clone or navigate to project
cd packwise-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Building for Production

```bash
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/           # React components
│   ├── ItemInput/       # Item input screens
│   ├── Recommendations/ # Results display
│   ├── TripSetup/       # Trip configuration
│   └── shared/          # Reusable components
├── models/              # TypeScript types
├── services/            # Business logic
│   ├── database.ts      # IndexedDB operations
│   ├── mlService.ts     # ML model wrapper
│   └── weightTaxEngine.ts # Calculation logic
├── store/               # Redux store
│   └── slices/          # Redux slices
├── styles/              # Theme & styles
└── App.tsx              # Main app component
```

## How It Works

### The Weight Tax Algorithm

1. **Calculate Carry Cost**: `(Item Weight) × (Airline Fee/lb)`
2. **Calculate Destination Cost**: `(Base Price) × (Destination Multiplier)`
3. **Compare & Recommend**:
   - **BRING**: If carry cost < 70% of destination cost
   - **BUY**: If destination cost < 80% of carry cost
   - **SKIP**: If neither is compelling

### Example

- Shampoo: 0.8 lbs, $6.99 base price
- Spirit Airlines: $3.61/lb rate = $2.88 carry cost
- NYC (High-Cost): $6.99 × 1.25 = $8.74 destination cost
- **Recommendation**: BRING IT (save $5.86)

## Supported Airlines

- Spirit Airlines (NK)
- Frontier Airlines (F9)
- Southwest Airlines (WN)
- Delta Basic Economy (DL)
- United Basic Economy (UA)

## Destination Tiers

- **Budget** (1.0×): Boise, Oklahoma City, Des Moines...
- **Mid** (1.1×): Denver, Austin, Portland...
- **High** (1.25×): NYC, San Francisco, Los Angeles...

## Features (MVP)

✅ Airline & destination selection
✅ Item database (15 items)
✅ Weight Tax calculations
✅ Bring/Buy/Skip recommendations
✅ Savings summary
✅ Offline functionality
✅ Responsive mobile UI

🚀 **Future Features**:
- Photo upload with AI detection
- Custom items with user weight estimates
- Trip history & saved trips
- Export packing lists
- Carbon footprint tracking
- Integration with flight APIs

## Development

```bash
# Run linter
npm run lint

# Type check
npm run type-check

# Format code
npm run format
```

## PWA Capabilities

- ✅ Installable on iOS and Android
- ✅ Works offline
- ✅ Service Worker for caching
- ✅ Responsive design

## License

MIT

## Contact

Manashvi Vats  
manashvi.vats@students.mccc.edu

## Product Documentation

See [Product Strategy](../product%20stratergy) and [Implementation Plan](../ImplementationPlan.md) for complete details.
