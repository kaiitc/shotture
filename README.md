# Shotture

A lightweight web app for editing and beautifying screenshots.

## Features (Planned)
- Basic editing: crop, resize, annotate (text, arrows, shapes)
- Mockup frames: device frames (phone, browser, laptop)
- Background effects: gradients, shadows, rounded corners

## Tech Stack
- Vue 3 + TypeScript
- Vite (build tool)
- Canvas API for image manipulation

## Project Structure
```
shotture/
├── src/
│   ├── components/     # Vue components
│   ├── composables/    # Vue composables (hooks)
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript types
│   ├── assets/         # Static assets
│   │   ├── icons/
│   │   ├── images/
│   │   └── fonts/
│   ├── stores/         # Pinia stores
│   ├── views/          # Page components
│   └── styles/         # Global styles
├── public/             # Static files
├── tests/
│   ├── unit/
│   └── e2e/
├── docs/               # Documentation
└── plans/              # Implementation plans
```

## Getting Started
```bash
# Install dependencies (after setup)
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## License
MIT
