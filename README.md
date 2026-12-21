# EliteMentor

**EliteMentor** is a full-stack Learning Management System (LMS) built with **Next.js (App Router)**, **React**, **TypeScript**, **Prisma**, **PostgreSQL**, **Better Auth**, **Stripe**, **Tigris (S3-compatible storage)**, **Arcjet**, **Tailwind CSS**, and **Shadcn UI**. It provides a structured course catalog, Google OAuth authentication, Stripe checkout enrollment, an admin course-authoring suite with drag-and-drop curriculum management, and a student learning workspace with video streaming and rich-text lesson notes.

---

## Features

- **Public Catalog & Course Previews**: Browse published courses with level, duration, category, pricing, and expandable chapter-by-chapter syllabi before enrolling (`app/(public)/`).
- **Google OAuth & Role-Based Access**: Sign in via Google OAuth powered by **Better Auth**, with Prisma-backed sessions and role-based admin gating (`admin` plugin) that restricts `/admin` routes via middleware and server checks.
- **Stripe Checkout & Webhook Fulfillment**: Enroll in courses through Stripe Checkout sessions (`mode: "payment"`), with idempotent enrollment creation (`Pending` -> `Active`) finalized by verified `checkout.session.completed` webhook events.
- **Admin Analytics Dashboard**: Monitor total signups, enrolled customers, course counts, lesson counts, and interactive daily enrollment charts built with **Recharts** (`app/admin/page.tsx`).
- **Drag-and-Drop Curriculum Builder**: Create courses, chapters, and lessons, and reorder chapters and lessons in real time using **`@dnd-kit`** with transactional position updates in PostgreSQL.
- **Rich-Text Lesson Editor**: Author formatted course descriptions and lesson notes using **Tiptap** (`@tiptap/react`, `@tiptap/starter-kit`, text alignment) stored as JSON and rendered cleanly for students.
- **Direct Presigned S3 / Tigris Uploads**: Upload course thumbnails (`image/*`, max 5 MB) and lesson videos (`video/*`, max 1 GB) directly from the browser using **`react-dropzone`** and AWS SDK v3 presigned `PUT` URLs.
- **Student Learning Dashboard**: Track enrolled and available courses, navigate chapters from the course sidebar, stream HTML5 videos with custom thumbnails, and read formatted lesson notes.
- **Edge & Action Rate Limiting**: Protect authentication, course mutations, enrollment actions, and S3 upload/delete endpoints with **Arcjet** Shield, bot detection, and fixed/sliding-window rate limits.
- **Responsive Themeable UI**: Styled with **Tailwind CSS v4**, **Shadcn UI**, **Radix UI**, and **`next-themes`** for light/dark mode switching.

---

## Tech Stack

**Frontend & UI**
- Next.js `16.2.4` (App Router, Server Actions, Turbopack/React Server Components)
- React `19.2.4` & TypeScript `5`
- Tailwind CSS `4` & `@tailwindcss/typography`
- Shadcn UI, Radix UI, Lucide React, Recharts, Sonner, Canvas Confetti
- Tiptap (`@tiptap/react`) & `@dnd-kit` (sortable curriculum)
- React Hook Form & Zod `4`

**Backend, Database & Auth**
- PostgreSQL (compatible with local Postgres or Neon)
- Prisma `7.8.0` (`@prisma/client` + `@prisma/adapter-pg` + `pg`)
- Better Auth `1.6.9` (Google OAuth + `admin` plugin)
- `@t3-oss/env-nextjs` (build-time & runtime environment variable validation)

**Payments, Storage & Security**
- Stripe `22.1.1` (Checkout Sessions + Webhooks)
- Tigris / AWS S3 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`)
- Arcjet (`@arcjet/next`, `@arcjet/ip`, `@arcjet/inspect`)

---

## Integrations & Security Matrix

| Service | Integration Layer | Purpose | Rate Limits / Guards |
|---|---|---|---|
| **PostgreSQL + Prisma** | `lib/db.ts`, `prisma/schema.prisma` | Users, auth sessions, courses, chapters, lessons, enrollments, progress | `PrismaPg` connection pool adapter |
| **Better Auth** | `lib/auth.ts`, `app/api/auth/[...all]/route.ts` | Google OAuth sign-in, cookie sessions, `admin()` role plugin | Arcjet bot detection + signup sliding window (`5 req / 2m`) |
| **Stripe** | `lib/stripe.ts`, `app/api/webhook/stripe/route.ts` | Customer creation, Checkout sessions, `checkout.session.completed` webhook | Signature verification via `STRIPE_WEBHOOK_SECRET`; enrollment action limited (`11 req / 1m`) |
| **Tigris (S3)** | `lib/s3client.ts`, `app/api/s3/*` | Presigned URL uploads & object deletion for thumbnails and videos | Admin-only (`requireAdmin`) + Arcjet fixed window (`11 req / 1m`) |
| **Arcjet** | `middleware.ts`, `lib/arcjet.ts` | Global bot filtering and Shield WAF across routes and Server Actions | Allows `CATEGORY:SEARCH_ENGINE`, `CATEGORY:MONITOR`, `CATEGORY:PREVIEW`, `STRIPE_WEBHOOK` |

> [!NOTE]
> `middleware.ts` runs Arcjet bot detection globally on every route except `_next/static`, `_next/image`, `favicon.ico`, and `/api/auth/*`, and enforces session cookie checks on `/admin/:path*`.

---

## Project Structure

```text
EliteMentor/
├── app/
│   ├── (auth)/                   # Login route and Google OAuth form
│   ├── (public)/                 # Landing page, public course catalog, course detail & enroll action
│   ├── admin/                    # Admin dashboard, course CRUD, chapter/lesson builder & delete flows
│   ├── api/
│   │   ├── auth/[...all]/        # Better Auth route handler protected by Arcjet
│   │   ├── s3/upload/            # Presigned S3 PUT URL generator (admin-only)
│   │   ├── s3/delete/            # S3 object deletion endpoint (admin-only)
│   │   └── webhook/stripe/       # Stripe webhook handler for enrollment activation
│   ├── dashboard/                # Student dashboard, enrolled courses, course sidebar & lesson player
│   ├── data/                     # Server-only data access helpers (admin, course, user)
│   ├── not-admin/                # Unauthorized access fallback page for non-admin users
│   ├── payment/                  # Stripe checkout success & cancel pages
│   ├── globals.css               # Tailwind CSS v4 & theme tokens
│   └── layout.tsx                # Root layout with ThemeProvider & Toaster
├── components/
│   ├── file-uploader/            # Dropzone uploader with XHR progress & S3 deletion
│   ├── general/                  # Shared UI states (EmptyState)
│   ├── rich-text-editor/         # Tiptap editor, menubar, and JSON description renderer
│   ├── sidebar/                  # Admin dashboard sidebar, KPI cards & Recharts chart
│   └── ui/                       # Shadcn UI primitives
├── hooks/                        # Custom React hooks (S3 URL builder, confetti, sign-out, mobile)
├── lib/
│   ├── generated/prisma/         # Generated Prisma Client output directory
│   ├── arcjet.ts                 # Shared Arcjet client & rule exports
│   ├── auth.ts                   # Better Auth server configuration
│   ├── auth-client.ts            # Better Auth React client
│   ├── db.ts                     # PrismaClient singleton with pg adapter
│   ├── env.ts                    # Zod-validated env schema (@t3-oss/env-nextjs)
│   ├── s3client.ts               # AWS S3 client configured for Tigris
│   ├── stripe.ts                 # Stripe SDK client
│   └── zodSchemas.ts             # Course, chapter, and lesson validation schemas
├── prisma/
│   └── schema.prisma             # PostgreSQL database schema
├── public/                       # Static assets & logos
├── .env.example                  # Environment variable template
├── middleware.ts                 # Arcjet bot protection & /admin session guard
├── next.config.ts                # Next.js image remotePatterns for Tigris
├── package.json                  # Project dependencies and npm scripts
└── prisma.config.ts              # Prisma 7 CLI datasource configuration
```

---

## Getting Started

### Prerequisites

Make sure you have the following before setting up the project:

- **Node.js** `v20+` and **npm**
- A **PostgreSQL** database (local PostgreSQL or [Neon](https://neon.tech/))
- A **Google Cloud** project (for OAuth 2.0 credentials)
- A **Tigris** (or AWS S3-compatible) object storage bucket and access keys
- A **Stripe** account (plus [Stripe CLI](https://stripe.com/docs/stripe-cli) for local webhook forwarding)
- An **Arcjet** account and site key

### Clone the Repository

```bash
git clone https://github.com/iamsayedanowar/EliteMentor.git
cd EliteMentor
```

---

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in the root directory and fill in all required values (see the [Configuration Guide](#configuration-guide) below for step-by-step instructions on obtaining each value):

```bash
cp .env.example .env
```

```env
# Database (PostgreSQL / Neon)
DATABASE_URL="postgresql://user:password@localhost:5432/elitementor?sslmode=verify-full"

# Better Auth & Google OAuth
BETTER_AUTH_SECRET="your-32-byte-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Arcjet Security
ARCJET_KEY="ajkey_..."

# S3 / Tigris Object Storage
AWS_ACCESS_KEY_ID="tid_..."
AWS_SECRET_ACCESS_KEY="tsec_..."
AWS_ENDPOINT_URL_S3="https://fly.storage.tigris.dev"
AWS_ENDPOINT_URL_IAM="https://fly.iam.tigris.dev"
AWS_REGION="auto"
NEXT_PUBLIC_AWS_S3_BUCKET="em-bucket"

# Stripe Payments
# SSK = Stripe Secret Key (sk_test_... or sk_live_...)
SSK="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

#### Environment Variables Reference

> [!IMPORTANT]
> `lib/env.ts` validates all 14 environment variables at runtime via `@t3-oss/env-nextjs`. Missing or malformed variables will prevent the application from booting or building.

| Variable | Scope | Description | How to Obtain |
|---|---|---|---|
| `DATABASE_URL` | Server | PostgreSQL connection string used by Prisma & `pg` | Local Postgres or Neon Dashboard → **Connection Details** |
| `BETTER_AUTH_SECRET` | Server | Secret key used by Better Auth to sign cookies and tokens | Generate via `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Server | Base URL of the app (used for Stripe redirect URLs & auth callbacks) | `http://localhost:3000` locally, or your production domain |
| `GOOGLE_CLIENT_ID` | Server | Google OAuth 2.0 Client ID | Google Cloud Console → **APIs & Services → Credentials** |
| `GOOGLE_CLIENT_SECRET` | Server | Google OAuth 2.0 Client Secret | Google Cloud Console → **APIs & Services → Credentials** |
| `ARCJET_KEY` | Server | Arcjet site key for Shield, bot detection, and rate limiting | Arcjet Dashboard → **Site Settings → API Keys** |
| `AWS_ACCESS_KEY_ID` | Server | S3 / Tigris access key ID (read automatically by AWS SDK v3) | Tigris Dashboard → **Access Keys** |
| `AWS_SECRET_ACCESS_KEY` | Server | S3 / Tigris secret access key (read automatically by AWS SDK v3) | Tigris Dashboard → **Access Keys** |
| `AWS_ENDPOINT_URL_S3` | Server | S3-compatible endpoint URL | `https://fly.storage.tigris.dev` (for Tigris) |
| `AWS_ENDPOINT_URL_IAM` | Server | IAM endpoint URL for Tigris | `https://fly.iam.tigris.dev` (for Tigris) |
| `AWS_REGION` | Server | Storage region (`auto` for Tigris) | `auto` (Tigris) or your AWS region |
| `NEXT_PUBLIC_AWS_S3_BUCKET` | Client & Server | Public bucket name used for uploads and constructing media URLs | Tigris Dashboard → **Buckets** |
| `SSK` | Server | Stripe Secret Key (`sk_test_...` or `sk_live_...`) | Stripe Dashboard → **Developers → API keys** |
| `STRIPE_WEBHOOK_SECRET` | Server | Stripe webhook signing secret (`whsec_...`) | `stripe listen` CLI output or Stripe Dashboard → **Webhooks** |

### 3. Generate Prisma Client & Push Schema

```bash
npx prisma generate
npx prisma db push
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build & Preview Production Build

```bash
npm run build
npm run start
```

---

## Configuration Guide

### 1. PostgreSQL & Prisma Setup

1. **Create a Database**
   - Use a local PostgreSQL instance or create a project in [Neon](https://neon.tech/).
   - Copy the PostgreSQL connection string into `DATABASE_URL` in `.env`.
2. **Generate Client & Push Schema**
   - Run `npx prisma generate` (outputs the client to `lib/generated/prisma`) and `npx prisma db push` to create all tables.
3. **Database Schema Specification**

   | Table / Model | Primary Key | Key Columns & Types | Relationships & Cascade Rules | Indexes / Unique Constraints |
   |---|---|---|---|---|
   | `user` (`User`) | `id` (`String`) | `name`, `email`, `emailVerified` (`Boolean`), `image?`, `stripeId?`, `role?`, `banned?`, `banReason?`, `banExpires?` | 1:N with `Session`, `Account`, `Course`, `Enrollment`, `LessonProgress` | `@unique([email])`, `@unique(stripeId)` |
   | `session` (`Session`) | `id` (`String`) | `expiresAt`, `token`, `ipAddress?`, `userAgent?`, `userId`, `impersonatedBy?` | Belongs to `User` (`onDelete: Cascade`) | `@unique([token])`, `@@index([userId])` |
   | `account` (`Account`) | `id` (`String`) | `accountId`, `providerId`, `userId`, `accessToken?`, `refreshToken?`, `idToken?`, `scope?`, `password?` | Belongs to `User` (`onDelete: Cascade`) | `@@index([userId])` |
   | `verification` (`Verification`) | `id` (`String`) | `identifier`, `value`, `expiresAt` | Standalone auth verification records | `@@index([identifier])` |
   | `Course` | `id` (`UUID`) | `title`, `description`, `fileKey`, `price` (`Int`), `duration` (`Int`), `level` (`Beginner \| Intermediate \| Advanced`), `priceId`, `category`, `smallDescription`, `slug`, `status` (`Draft \| Published \| Archive`), `userId` | Belongs to `User`; 1:N with `Chapter` and `Enrollment` (`onDelete: Cascade`) | `@unique(priceId)`, `@unique(slug)` |
   | `Chapter` | `id` (`UUID`) | `title`, `position` (`Int`), `courseId` | Belongs to `Course` (`onDelete: Cascade`); 1:N with `Lesson` | — |
   | `Lesson` | `id` (`UUID`) | `title`, `description?`, `thumbnailKey?`, `videoKey?`, `position` (`Int`), `chapterId` | Belongs to `Chapter` (`onDelete: Cascade`); 1:N with `LessonProgress` | — |
   | `Enrollment` | `id` (`UUID`) | `amount` (`Int`), `status` (`Pending \| Active \| Cancelled`), `courseId`, `userId` | Belongs to `Course` & `User` (`onDelete: Cascade`) | `@@unique([userId, courseId])` |
   | `LessonProgress` | `id` (`UUID`) | `completed` (`Boolean`), `userId`, `lessonId` | Belongs to `User` & `Lesson` (`onDelete: Cascade`) | `@@unique([userId, lessonId])` |

4. **Granting Admin Access**
   - Sign in once on `/login` so your user record is created in the `user` table.
   - Open Prisma Studio (`npx prisma studio`) or run SQL against PostgreSQL to set `role = 'admin'` on your user row. Users without `role = 'admin'` are redirected to `/not-admin` when visiting `/admin`.

---

### 2. Better Auth & Google OAuth Setup

1. **Generate `BETTER_AUTH_SECRET`**
   - Run `openssl rand -base64 32` (or generate any 32+ character random string) and assign it to `BETTER_AUTH_SECRET` in `.env`.
   - Set `BETTER_AUTH_URL="http://localhost:3000"`.
2. **Create Google OAuth Credentials**
   - Open the [Google Cloud Console](https://console.cloud.google.com/) and create or select a project.
   - Go to **APIs & Services → OAuth consent screen**, configure your app (select **External** for testing), and add your email.
   - Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
   - Application type: **Web application**.
   - **Authorized JavaScript origins**:
     - `http://localhost:3000`
   - **Authorized redirect URIs**:
     - `http://localhost:3000/api/auth/callback/google`
   - Copy the **Client ID** and **Client Secret** into `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`.

---

### 3. Tigris (S3-Compatible) Object Storage Setup

1. **Create a Bucket**
   - Sign in to the [Tigris Console](https://console.tigris.dev/) (or Fly.io Tigris) and create a bucket (e.g., `em-bucket`).
   - Enable **Public** read access for the bucket (or objects) if serving thumbnails and videos directly via `https://<bucket>.t3.tigrisfiles.io/<key>`.
   - Configure **CORS** on the bucket to allow `PUT` and `GET` requests from `http://localhost:3000` (and your production domain) with `Content-Type` allowed in headers, because the browser uploads files directly to the presigned `PUT` URL.
2. **Create Access Keys**
   - Generate an access key pair with Editor/Read-Write permissions for the bucket.
   - Copy the values into `.env`:
     - `AWS_ACCESS_KEY_ID`
     - `AWS_SECRET_ACCESS_KEY`
     - `AWS_ENDPOINT_URL_S3="https://fly.storage.tigris.dev"`
     - `AWS_ENDPOINT_URL_IAM="https://fly.iam.tigris.dev"`
     - `AWS_REGION="auto"`
     - `NEXT_PUBLIC_AWS_S3_BUCKET="em-bucket"`

> [!TIP]
> If you choose a bucket name other than `em-bucket`, update `images.remotePatterns` in [next.config.ts](next.config.ts) so `<your-bucket>.t3.tigrisfiles.io` is permitted by `next/image`.

---

### 4. Stripe Payments & Webhooks Setup

1. **API Key**
   - Open the [Stripe Dashboard](https://dashboard.stripe.com/) (enable **Test mode** for local development).
   - Navigate to **Developers → API keys**, copy your **Secret key** (`sk_test_...`), and paste it into `SSK` in `.env`.
2. **Local Webhook Forwarding (Stripe CLI)**
   - Install and authenticate the Stripe CLI (`stripe login`).
   - Start a listener forwarding events to the webhook endpoint:
     ```bash
     stripe listen --forward-to localhost:3000/api/webhook/stripe
     ```
   - Copy the printed signing secret (`whsec_...`) into `STRIPE_WEBHOOK_SECRET` in `.env`.
3. **Production Webhook Endpoint**
   - In Stripe Dashboard → **Developers → Webhooks → Add endpoint**, set the URL to `https://<your-domain>/api/webhook/stripe` and subscribe to the `checkout.session.completed` event.

> [!IMPORTANT]
> Course creation in `app/admin/courses/create/actions.ts` creates a Stripe Product with `default_price_data` in `inr`, while `enrollInCourseAction` in `app/(public)/courses/[slug]/actions.ts` currently passes a test Stripe Price ID (`price_1TZQ9VGzPtdCxJauY4SKvs1a`) to `stripe.checkout.sessions.create`. Update that line to use `course.priceId` (or a valid Price ID from your own Stripe account) before testing checkout against your own Stripe keys.

---

### 5. Arcjet Security Setup

1. Sign up or log in to the [Arcjet Dashboard](https://app.arcjet.com/).
2. Create a new site for your Next.js application.
3. Copy the site key (`ajkey_...`) and paste it into `ARCJET_KEY` in `.env`.

---

## Deployment

When deploying to **Vercel** (or another Node.js host):

1. Add all 14 variables from `.env.example` to your hosting provider's environment settings, updating `BETTER_AUTH_URL` to your production URL (e.g., `https://elitementor.yourdomain.com`).
2. Add your production Authorized JavaScript origin and callback URI (`https://<your-domain>/api/auth/callback/google`) in Google Cloud Console.
3. Add your production domain to your Tigris bucket CORS policy.
4. Register your production Stripe webhook endpoint (`https://<your-domain>/api/webhook/stripe`) and update `STRIPE_WEBHOOK_SECRET` with the live/production signing secret.
5. Ensure `npx prisma generate` and `npx prisma db push` (or migrations) have been run against your production PostgreSQL database before starting the app.

---

## Available Scripts

| Script / Command | Action | Description |
|---|---|---|
| `npm run dev` | `next dev` | Starts the Next.js development server on `http://localhost:3000` |
| `npm run build` | `next build` | Builds the production application bundle |
| `npm run start` | `next start` | Runs the compiled production server |
| `npm run lint` | `eslint` | Lints the codebase with ESLint (`eslint-config-next`) |
| `npx prisma generate` | Prisma CLI | Generates the Prisma Client into `lib/generated/prisma` |
| `npx prisma db push` | Prisma CLI | Pushes `prisma/schema.prisma` directly to PostgreSQL |
| `npx prisma studio` | Prisma CLI | Opens the visual database browser to inspect tables or set `role = 'admin'` |

---

## License

No license file is currently specified in this repository.
