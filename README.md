# Homigo

Find your next home. Homigo is a property listing site where owners post flats, houses and plots for sale or rent, and buyers and renters can search, save and enquire directly with the owner.

> Portfolio project by Rohit Gautam. It runs on sample data and is not a real property business.

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Server Actions), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL on [Neon](https://neon.tech), with [Drizzle ORM](https://orm.drizzle.team) and drizzle-kit migrations
- **Auth:** [Better Auth](https://www.better-auth.com) (email + password, roles: `user` / `owner` / `admin`)
- **Forms and validation:** react-hook-form + Zod
- **Image uploads:** Cloudinary (signed uploads)
- **Toasts:** sonner

## Features

- Search by city or locality with filters for budget, property type and bedrooms, plus sorting and pagination
- Property pages with photo gallery, map, share link and EMI estimate
- Signup and login with email + password (6-digit email OTP is built, turned off until an email service is added)
- Save homes to a wishlist
- Send an enquiry to the owner; owners read them in their dashboard
- Owners post and edit properties with photo uploads, publish them and mark them sold or rented
- Compare saved homes side by side
- Notifications when an owner gets an enquiry
- Profile editing and password change
- Admin panel to view users and hide or show listings
- Role-based route protection (`user` / `owner` / `admin`)
- Share images generated for the site and for each property

### Not built yet

Delete listing, phone OTP login, password reset and the contact form.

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
# Email OTP is currently turned off in lib/auth.ts.
EMAIL_PROVIDER=
```

### 3. Run the database migrations

```bash
npm run db:migrate
```

### Sample data (optional)

```bash
node scripts/seed.mjs         # sample listings (sign up once first)
node scripts/add-photos.mjs   # photos from scripts/photos/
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
