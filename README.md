# Homigo

Find your next home. Homigo is a property listing site where owners post flats, houses and plots for sale or rent, and buyers and renters can search, save and enquire directly with the owner.

> Work in progress: this is a learning project. The UI is mostly done; many pages still run on dummy data. See [PENDING.md](PENDING.md) for the full to-do list.

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Server Actions), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL on [Neon](https://neon.tech), with [Drizzle ORM](https://orm.drizzle.team) and drizzle-kit migrations
- **Auth:** [Better Auth](https://www.better-auth.com) (email + password, email OTP verification, roles: `user` / `owner` / `admin`)
- **Forms and validation:** react-hook-form + Zod
- **Image uploads:** Cloudinary (signed uploads)
- **Toasts:** sonner

## Features

### Working
- Signup, login and logout with email + password
- Email verification with a 6-digit OTP (the OTP is printed in the server console for now)
- Role-based route protection: login-only pages, owner-only pages and an admin area
- Become an owner from the profile page
- Post a property with photos uploaded to Cloudinary
- Featured listings on the home page and property detail pages loaded from the database
- EMI calculator on sale listings
- Open Graph share images for the site and for each property

### UI only (not wired up yet)
- Search filters, sorting and pagination on `/properties`
- Saved homes, compare, my enquiries and notifications
- Owner dashboard actions (publish, mark sold or rented, delete) and owner enquiries
- Edit property
- Admin tools (verify owners, hide listings, ban users, reports)
- Phone OTP login, reset password and the contact form

## Project structure

```
app/
  (auth)/            login, signup, phone login, forgot and reset password
  (protectedPages)/  pages that need login: saved, compare, enquiries,
                     notifications, profile, post-properties, owner/*
  admin/             admin dashboard (admin role only)
  properties/        search page and property detail page ([id])
  city/[city]/       city pages
  api/auth/          Better Auth route handler
actions/             Server Actions (auth, owner, create property, uploads)
components/          UI components, grouped by area (home, property, owner, site, ui...)
db/schemas/          Drizzle table definitions
drizzle/             generated SQL migrations
lib/
  auth.ts            Better Auth config
  services/          database queries (properties, auth)
  schemas/           Zod schemas for forms
  helper/            small helpers (price formatting, display values)
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the project root:

```bash
# Neon Postgres connection string
DATABASE_URL=

# Better Auth: generate the secret with `openssl rand -base64 32`
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

# Used for absolute URLs in share images
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Cloudinary (image uploads)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

# Optional: set to "resend" once real email sending is added.
# Until then, OTPs are logged to the server console.
EMAIL_PROVIDER=
```

### 3. Run the database migrations

```bash
npm run db:migrate
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command               | What it does                                      |
| --------------------- | ------------------------------------------------- |
| `npm run dev`         | Start the development server                      |
| `npm run build`       | Build for production                              |
| `npm run start`       | Run the production build                          |
| `npm run lint`        | Run ESLint                                        |
| `npm run db:generate` | Generate a new migration after changing a schema  |
| `npm run db:migrate`  | Apply pending migrations to the database          |
| `npm run db:studio`   | Open Drizzle Studio to browse the database        |

## Database tables

`users`, `sessions`, `accounts`, `verifications` (Better Auth), `properties`, `property_images`, `favorites`, `enquiries`, `notifications`.
