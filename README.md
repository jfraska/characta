# Characta

description project

## Requirements

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [pnpm](https://pnpm.io/)
- [Docker](https://www.docker.com/)

## Getting Started

### 1. Install dependencies

```sh
pnpm install
```

### 2. Run services locally (optional)

If you want to start the required services (e.g., database, storage, etc.) locally, run:

```sh
docker compose -f docker-compose.local.yml up -d
```

### 2. Start the application

Run the following command to start the development server:

```sh
pnpm run dev
```

Once started, the application will be available at http://localhost:3000.

## Additional commands for development

### Add a new component to the UI package

```sh
pnpm repo/ui [shadcn add sonner]
```

### Install a dependency in the Web app

```sh
pnpm web install [package-name]
```

## Packages

- `web`: a [Next.js](https://nextjs.org/) app
- `server`: an [Express](https://expressjs.com/) server
- `ui`: a [Shadcn](https://https://ui.shadcn.com//) component library
