# Shotture

A lightweight screenshot beautifier. Add backgrounds, frames, and effects to your screenshots.

## Features

- **Gradient Backgrounds** - 9 preset gradients and solid colors
- **Window Frames** - macOS, Browser, Shadow, or None
- **Customization** - Adjustable padding and border radius
- **Drag & Drop** - Upload screenshots easily
- **Export** - Download as PNG

## Tech Stack

- Vue 3 + TypeScript
- Pinia (state management)
- Vite (build tool)
- html2canvas (export)

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

### Docker Deployment

```bash
# Clone repository
git clone https://github.com/yourusername/shotture.git
cd shotture

# Build and run
docker compose up -d

# Access at http://localhost:3000
```

### Manual Docker Commands

```bash
# Build image
docker build -t shotture .

# Run container
docker run -d -p 3000:3000 --name shotture shotture

# Stop container
docker stop shotture

# Remove container
docker rm shotture
```

## Project Structure

```
shotture/
├── src/
│   ├── components/     # Vue components
│   ├── composables/    # Vue composables
│   ├── stores/         # Pinia stores
│   ├── types/          # TypeScript types
│   └── utils/          # Utilities & constants
├── Dockerfile          # Multi-stage build
├── docker-compose.yml  # Docker Compose config
└── nginx.conf          # Nginx configuration
```

## License

MIT
