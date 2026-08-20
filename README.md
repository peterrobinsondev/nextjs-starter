<p align="center">
  <img src="./public/logo.png" alt="Next.js Starter" width="240">
</p>

# Next.js Starter

A reusable starter template for building full-stack Next.js applications with TypeScript, Tailwind CSS, shadcn/ui, Supabase and Docker.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- Docker

## Getting Started

### 1. Configure the project

Update the project-specific values in `.env`:

```env
COMPOSE_PROJECT_NAME=my-project
LOCAL_DOMAIN=my-project.local
APP_PORT=3001
LOCAL_UID=1000
LOCAL_GID=1000
```

Also update the Supabase project ID in `supabase/config.toml`:

```toml
project_id = "my-project"
```

Add the local domain to your hosts file.

### 2. Configure environment variables

Create `.env.local` from the included example:

```bash
cp .env.local.example .env.local
```

The following variables are available:

```env
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_INTERNAL_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

Google Analytics is optional and only loads in production when a measurement ID is provided.

### 3. Start the development environment

Start the Docker container, then enter the app container:

```bash
docker compose up -d
docker compose exec app bash
```

Install the project dependencies:

```bash
npm install
```

Start the local Supabase environment:

```bash
supabase start
```

Add the Supabase credentials returned by:

```bash
supabase status
```

to `.env.local`.

Finally, start the Next.js development server:

```bash
npm run dev
```

The project should now be available at the domain configured by `LOCAL_DOMAIN`.

## Checks

Before committing or deploying, the project can be checked with:

```bash
npm run lint
npm run build
```

## Notes

This starter is intended as a clean foundation for new projects. Application-specific components, database migrations, assets and functionality should be added as required.