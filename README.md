# Tours App

A modern Next.js application for browsing and exploring tours around the world.

## Features

- 🌍 Browse amazing tours from around the world
- 🎨 Beautiful, responsive UI with Tailwind CSS
- ⚡ Built with Next.js 16 App Router
- 📱 Mobile-friendly design
- 🌓 Dark mode support
- 🔍 ESLint configured with best practices
- 📦 Type-safe with TypeScript

## Tech Stack

- **Framework**: Next.js 16.2.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Package Manager**: pnpm
- **Linting**: ESLint with custom rules

## Getting Started

### Prerequisites

- Node.js 20+ installed
- pnpm installed (`npm install -g pnpm`)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
pnpm install
```

### Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

Navigate to [http://localhost:3000/tours](http://localhost:3000/tours) to see the tours page.

### Building for Production

Build the application:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

### Linting

Run ESLint to check code quality:

```bash
pnpm lint
```

## Project Structure

```
tours-app/
├── app/
│   ├── api/
│   │   └── tours/
│   │       └── route.ts          # API endpoint for fetching tours
│   ├── tours/
│   │   └── page.tsx               # Tours listing page
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── types/
│   └── tour.ts                    # TypeScript type definitions
├── public/                        # Static assets
├── eslint.config.mjs              # ESLint configuration
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Project dependencies
```

## API Routes

### GET /api/tours

Fetches all available tours.

**Response:**
```json
{
  "success": true,
  "results": 6,
  "data": [
    {
      "id": "1",
      "name": "Tour Name",
      "description": "Tour description",
      "duration": 7,
      "price": 1299,
      "location": "Location",
      "image": "https://...",
      "maxGroupSize": 15,
      "difficulty": "medium"
    }
  ]
}
```

## ESLint Configuration

The project includes a comprehensive ESLint setup with:

- TypeScript best practices
- React and React Hooks rules
- Next.js specific rules
- Import organization
- Code quality and consistency rules

Key rules:
- No unused variables (with underscore prefix exception)
- Consistent type imports
- Proper React hooks usage
- Import ordering and grouping
- No console.log (warnings only)
- Prefer const over let

## Future Enhancements

- [ ] Add database integration
- [ ] Implement tour details page
- [ ] Add booking functionality
- [ ] User authentication
- [ ] Tour reviews and ratings
- [ ] Search and filter functionality
- [ ] Admin panel for tour management

## License

MIT

