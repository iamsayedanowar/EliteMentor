# EliteMentor

EliteMentor is a full-stack Learning Management System (LMS) built with Next.js (App Router), PostgreSQL, Prisma, Better Auth, Stripe, Tigris (S3-compatible storage), and Arcjet.

Developers can use it as a reference for this stack, and educators can use it as a starting point to self-host courses with Google sign-in, Stripe checkout, and video lessons.

---

## Features

- Visitors browse `Published` courses at `/courses` and view pricing (in INR), duration, level, category, rich-text descriptions, and expandable chapters and lessons at `/courses/[slug]`.
- Google OAuth sign-in and PostgreSQL-backed sessions run through Better Auth (`lib/auth.ts`), and `/admin` routes redirect non-admin users (`session.user.role !== "admin"`) to `/not-admin`.
- Course enrollment (`enrollInCourseAction`) creates or reuses a Stripe customer, records a `Pending` enrollment, and opens Stripe Checkout. Verified `checkout.session.completed` events in `app/api/webhook/stripe/route.ts` mark the enrollment `Active`.
- `/admin` shows total signups, enrolled customer counts, course and lesson totals, a 30-day enrollment area chart (Recharts), and recent courses.
- Admins manage courses, chapters, and lessons under `/admin/courses`, and reorder chapters and lessons with `@dnd-kit` inside Prisma transactions.
- Tiptap (`@tiptap/react`) handles course descriptions and lesson notes, storing them as JSON strings.
- Course thumbnails (`image/*`, up to 5 MB) and lesson videos (`video/*`, up to 1 GB) upload directly from the browser to Tigris using presigned `PUT` URLs from `app/api/s3/upload/route.ts`.
- Enrolled students view their courses at `/dashboard` and watch HTML5 lesson videos alongside formatted notes at `/dashboard/[slug]/[lessonId]`.
- Arcjet bot detection runs globally in `middleware.ts`, and fixed or sliding rate-limit windows protect `/api/auth/sign-up`, `/api/s3/upload`, `/api/s3/delete`, course create/edit/delete actions, and enrollment.
- Light and dark themes use Tailwind CSS v4, Shadcn UI / Radix UI, and `next-themes`.

---

## Current limitations

Fix these items before running the app for real students:

- **Demo notice modal**: `DemoNoticeDialog` in `app/layout.tsx` opens on the first visit in each browser tab (stored in `sessionStorage`) to warn that the site is a demo. Remove it from `app/layout.tsx` before deploying.
- **Hardcoded Stripe Price ID**: `createCourse` in `app/admin/courses/create/actions.ts` creates a Stripe Product and saves `priceId` on `Course`, but `enrollInCourseAction` in `app/(public)/courses/[slug]/actions.ts` passes a hardcoded test Price ID (`price_1TZQ9VGzPtdCxJauY4SKvs1a`) to `stripe.checkout.sessions.create`. Change that line to `course.priceId`.
- **Course dashboard landing route**: `app/dashboard/page.tsx` links enrolled courses to `/dashboard/<slug>`, where `app/dashboard/[slug]/page.tsx` renders a placeholder `Hello` page instead of opening the first lesson. Visit `/dashboard/<slug>/<lessonId>` directly, or switch lessons from the sidebar inside a lesson view.
- **Lesson progress tracking**: `prisma/schema.prisma` includes a `LessonProgress` model, but `CourseSidebar` (`app/dashboard/_components/course-sidebar.tsx`) displays hardcoded text (`4/10 lessons`, `55% complete`), and the `Mark as complete` button in `app/dashboard/[slug]/[lessonId]/_components/CourseContent.tsx` has no click handler.
- **Dashboard links point to `/admin`**: The `Dashboard` link in `app/(public)/_components/navbar.tsx` and `app/(public)/_components/user-dropdown.tsx` goes to `/admin`. Students open their dashboard at `/dashboard`.
- **Email OTP unused on server**: `package.json` includes `resend` and `lib/auth-client.ts` registers `emailOTPClient()`, while `lib/auth.ts` only configures Google OAuth.
- **Case-mismatched uploader import**: `app/admin/courses/create/page.tsx`, `app/admin/courses/[courseId]/edit/_components/EditCourseForm.tsx`, and `app/admin/courses/[courseId]/[chapterId]/[lessonId]/_components/LessonForm.tsx` import `@/components/file-uploader/uploader` in lowercase, while the file on disk is `components/file-uploader/Uploader.tsx`.

---

## Tech stack

| Layer              | Packages / Tools                                                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Framework          | Next.js `16.2.4` (App Router, Server Actions), React `19.2.4`, TypeScript `5`                                                    |
| Styling & UI       | Tailwind CSS `4`, `@tailwindcss/typography`, Shadcn UI, Radix UI, Lucide React, Recharts, Sonner, Canvas Confetti, `next-themes` |
| Forms & Editors    | React Hook Form, Zod `4`, Tiptap (`@tiptap/react`, `@tiptap/starter-kit`), `@dnd-kit`                                            |
| Database & ORM     | PostgreSQL (local or Neon), Prisma `7.8.0`, `@prisma/adapter-pg`, `pg`                                                           |
| Auth & Validation  | Better Auth `1.6.9` (Google OAuth + `admin` plugin), `@t3-oss/env-nextjs`                                                        |
| Payments & Storage | Stripe `22.1.1`, Tigris / AWS SDK v3 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`), `react-dropzone`                   |
| Security           | Arcjet (`@arcjet/next`, `@arcjet/ip`, `@arcjet/inspect`)                                                                         |

---

## Integrations and security

| Service             | Files                                                                         | Role                                                                          | Guards and rate limits                                                                                      |
| ------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| PostgreSQL + Prisma | `lib/db.ts`, `prisma/schema.prisma`                                           | Stores users, sessions, courses, chapters, lessons, enrollments, and progress | Pooled via `PrismaPg`                                                                                       |
| Better Auth         | `lib/auth.ts`, `app/api/auth/[...all]/route.ts`                               | Google OAuth, cookie sessions, `admin()` role checks                          | Bot detection on POST; `/api/auth/sign-up` limited to 5 req / 2 min                                         |
| Stripe              | `lib/stripe.ts`, `app/api/webhook/stripe/route.ts`                            | Customer creation, Checkout sessions, `checkout.session.completed` webhook    | `STRIPE_WEBHOOK_SECRET` signature check; enrollment limited to 11 req / 1 min                               |
| Tigris (S3)         | `lib/s3client.ts`, `app/api/s3/upload/route.ts`, `app/api/s3/delete/route.ts` | Presigned `PUT` uploads (6 min expiry) and object deletion                    | `requireAdmin()` check + 11 req / 1 min fixed window                                                        |
| Arcjet              | `middleware.ts`, `lib/arcjet.ts`                                              | Shield WAF + global bot detection                                             | Allows search engines, monitors, link previews, and `STRIPE_WEBHOOK`; protects `/admin/:path*` cookie check |

---

## Project structure

```text
EliteMentor/
├── app/
│   ├── (auth)/                   # Login page and Google OAuth form
│   ├── (public)/                 # Home page, course catalog (/courses), course detail & enrollment
│   ├── admin/                    # Admin dashboard, course CRUD, chapter/lesson builder & delete pages
│   ├── api/
│   │   ├── auth/[...all]/        # Better Auth handler with Arcjet checks
│   │   ├── s3/upload/            # Presigned S3 PUT URL endpoint (admin-only)
│   │   ├── s3/delete/            # S3 object deletion endpoint (admin-only)
│   │   └── webhook/stripe/       # Stripe checkout.session.completed handler
│   ├── dashboard/                # Student dashboard, course sidebar & lesson player
│   ├── data/                     # Server-only queries and auth guards (admin, course, user)
│   ├── not-admin/                # Fallback page for non-admin users visiting /admin
│   ├── payment/                  # Stripe checkout success & cancel pages
│   ├── globals.css               # Tailwind CSS v4 styles and theme tokens
│   └── layout.tsx                # Root layout with ThemeProvider, Toaster, and DemoNoticeDialog
├── components/
│   ├── file-uploader/            # Dropzone Uploader.tsx with XHR progress & S3 delete
│   ├── general/                  # Shared UI (DemoNoticeDialog, EmptyState)
│   ├── rich-text-editor/         # Tiptap editor, menubar, and JSON renderer
│   ├── sidebar/                  # Admin sidebar, stat cards & Recharts enrollment chart
│   └── ui/                       # Shadcn UI components
├── hooks/                        # Custom hooks (S3 URL builder, confetti, sign-out, mobile, try-catch)
├── lib/
│   ├── generated/prisma/         # Generated Prisma Client output directory
│   ├── arcjet.ts                 # Shared Arcjet client
│   ├── auth.ts                   # Better Auth server config
│   ├── auth-client.ts            # Better Auth client config
│   ├── db.ts                     # PrismaClient singleton with pg adapter
│   ├── env.ts                    # Runtime & build-time env validation (@t3-oss/env-nextjs)
│   ├── s3client.ts               # S3Client configured for Tigris
│   ├── stripe.ts                 # Stripe SDK client
│   └── zodSchemas.ts             # Zod schemas for courses, chapters, and lessons
├── prisma/
│   └── schema.prisma             # PostgreSQL schema
├── public/                       # Static assets and logos
├── .env.example                  # Environment variable template
├── LICENSE                       # MIT License
├── middleware.ts                 # Arcjet bot detection & /admin session cookie redirect
├── next.config.ts                # Image remotePatterns for Tigris
├── package.json                  # Dependencies and npm scripts
└── prisma.config.ts              # Prisma 7 CLI datasource config
```

---

## Installation

### Prerequisites

- Node.js 20+ and npm
- A PostgreSQL database (local PostgreSQL or [Neon](https://neon.tech/))
- A Google Cloud project with OAuth 2.0 credentials
- A Tigris (or S3-compatible) bucket and access keys
- A Stripe account and the [Stripe CLI](https://stripe.com/docs/stripe-cli) for local webhook forwarding
- An Arcjet account and site key

### Setup steps

1. Clone the repository and install packages:

```bash
git clone https://github.com/iamsayedanowar/EliteMentor.git
cd EliteMentor
npm install
```

2. Create `.env` from the template:

```bash
cp .env.example .env
```

3. Fill in all 14 variables in `.env` (listed under [Configuration](#configuration)). `lib/env.ts` validates every variable with `@t3-oss/env-nextjs`, so missing or invalid values stop the build or server startup.

4. Generate the Prisma client and push the schema to PostgreSQL:

```bash
npx prisma generate
npx prisma db push
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test a production build locally:

```bash
npm run build
npm run start
```

---

## Configuration

### Environment variables

| Variable                    | Scope           | Purpose                                                    | Where to get it                                       |
| --------------------------- | --------------- | ---------------------------------------------------------- | ----------------------------------------------------- |
| `DATABASE_URL`              | Server          | PostgreSQL connection string for Prisma and `pg`           | Local Postgres or Neon **Connection Details**         |
| `BETTER_AUTH_SECRET`        | Server          | Secret used by Better Auth to sign cookies and tokens      | Generate with `openssl rand -base64 32`               |
| `BETTER_AUTH_URL`           | Server          | Base URL for auth callbacks and Stripe redirects           | `http://localhost:3000` locally, or your deployed URL |
| `GOOGLE_CLIENT_ID`          | Server          | Google OAuth 2.0 Client ID                                 | Google Cloud Console → **Credentials**                |
| `GOOGLE_CLIENT_SECRET`      | Server          | Google OAuth 2.0 Client Secret                             | Google Cloud Console → **Credentials**                |
| `ARCJET_KEY`                | Server          | Arcjet site key for Shield, bot detection, and rate limits | Arcjet Dashboard → **Site Settings → API Keys**       |
| `AWS_ACCESS_KEY_ID`         | Server          | S3 / Tigris access key ID (read by AWS SDK v3)             | Tigris Dashboard → **Access Keys**                    |
| `AWS_SECRET_ACCESS_KEY`     | Server          | S3 / Tigris secret access key (read by AWS SDK v3)         | Tigris Dashboard → **Access Keys**                    |
| `AWS_ENDPOINT_URL_S3`       | Server          | S3-compatible endpoint URL                                 | `https://fly.storage.tigris.dev` (Tigris)             |
| `AWS_ENDPOINT_URL_IAM`      | Server          | IAM endpoint URL for Tigris                                | `https://fly.iam.tigris.dev` (Tigris)                 |
| `AWS_REGION`                | Server          | Storage region (`lib/s3client.ts` passes `"auto"`)         | `auto` for Tigris, or your AWS region                 |
| `NEXT_PUBLIC_AWS_S3_BUCKET` | Client & Server | Bucket name used for uploads and media URLs                | Tigris Dashboard → **Buckets**                        |
| `SSK`                       | Server          | Stripe Secret Key (`sk_test_...` or `sk_live_...`)         | Stripe Dashboard → **Developers → API keys**          |
| `STRIPE_WEBHOOK_SECRET`     | Server          | Webhook signing secret (`whsec_...`)                       | `stripe listen` output or Stripe **Webhooks**         |

### Service setup notes

#### 1. PostgreSQL & Prisma

- Set `DATABASE_URL` in `.env`, then run `npx prisma generate` (writes to `lib/generated/prisma`) and `npx prisma db push`.
- Tables in `prisma/schema.prisma`: `user`, `session`, `account`, `verification`, `Course`, `Chapter`, `Lesson`, `Enrollment`, and `LessonProgress`.
- After signing in once at `/login`, grant yourself admin access by setting `role = 'admin'` on your row in the `user` table using `npx prisma studio` or SQL.

#### 2. Google OAuth (Better Auth)

- In Google Cloud Console, create a **Web application** OAuth client under **APIs & Services → Credentials**.
- Add `http://localhost:3000` to **Authorized JavaScript origins**.
- Add `http://localhost:3000/api/auth/callback/google` to **Authorized redirect URIs**.

#### 3. Tigris (S3-Compatible Storage)

- Create a bucket in the [Tigris Console](https://console.tigris.dev/).
- Enable public object read access if serving thumbnails and videos directly via `https://<bucket>.t3.tigrisfiles.io/<key>`.
- Add a CORS rule allowing `PUT` and `GET` requests from `http://localhost:3000` (and your production domain) with the `Content-Type` header allowed, because the browser uploads straight to the presigned URL.
- If your bucket is not named `em-bucket`, update `images.remotePatterns` in [next.config.ts](next.config.ts) so `next/image` allows `<your-bucket>.t3.tigrisfiles.io`.

#### 4. Stripe payments and webhooks

- Copy your test secret key (`sk_test_...`) into `SSK` in `.env`.
- Forward webhook events locally with the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhook/stripe
```

- Copy the `whsec_...` secret printed by the CLI into `STRIPE_WEBHOOK_SECRET`.
- In production, add a webhook endpoint at `https://<your-domain>/api/webhook/stripe` subscribed to `checkout.session.completed`.
- Update `price: "price_1TZQ9VGzPtdCxJauY4SKvs1a"` in `app/(public)/courses/[slug]/actions.ts` to `price: course.priceId` before testing checkout against your own Stripe account.

#### 5. Arcjet

- Create a Next.js site in the [Arcjet Dashboard](https://app.arcjet.com/) and copy its `ajkey_...` key into `ARCJET_KEY`.

---

## First example: create, publish, and enroll in a course

Once `.env` is configured and `npx prisma db push` has run:

1. Start the app and local Stripe webhook listener in separate terminals:

```bash
npm run dev
```

```bash
stripe listen --forward-to localhost:3000/api/webhook/stripe
```

2. Open [http://localhost:3000/login](http://localhost:3000/login) and sign in with Google.
3. Open Prisma Studio, find your record in the `user` table, and set `role` to `admin`:

```bash
npx prisma studio
```

4. Visit [http://localhost:3000/admin/courses/create](http://localhost:3000/admin/courses/create):
   - Enter a title and click **Generate** to populate the slug.
   - Fill in the short description, rich-text description, thumbnail image, category, level, duration (hours), and price (INR).
   - Change **Status** from `Draft` to `Published` so the course appears in the public catalog, then click **Create Course**.
5. On `/admin/courses`, open the edit view for your course, add a chapter, and add at least one lesson (with optional video and lesson notes).
6. Visit [http://localhost:3000/courses](http://localhost:3000/courses), open the course page, and click **Enroll now** (after replacing the hardcoded Price ID in `app/(public)/courses/[slug]/actions.ts` with `course.priceId`). Complete the Stripe test checkout; the webhook sets the enrollment to `Active`, and the course appears on [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

---

## Available scripts

| Command               | Action       | Purpose                                                         |
| --------------------- | ------------ | --------------------------------------------------------------- |
| `npm run dev`         | `next dev`   | Start the Next.js development server on `http://localhost:3000` |
| `npm run build`       | `next build` | Build the production bundle                                     |
| `npm run start`       | `next start` | Serve the production build                                      |
| `npm run lint`        | `eslint`     | Run ESLint with `eslint-config-next`                            |
| `npx prisma generate` | Prisma CLI   | Generate the Prisma Client in `lib/generated/prisma`            |
| `npx prisma db push`  | Prisma CLI   | Push `prisma/schema.prisma` changes to PostgreSQL               |
| `npx prisma studio`   | Prisma CLI   | Open Prisma Studio to inspect tables or set `role = 'admin'`    |

---

## License

This project is licensed under the [MIT License](LICENSE).
