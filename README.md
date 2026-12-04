# Dr. Supriya Hajela — Fertility Care Website

A responsive clinic website and admin portal for Dr. Supriya Hajela and Hajela Hospital in Bhopal. The public site presents clinic and treatment information, while a MongoDB-backed API supports appointment requests and admin-managed gallery and story content.

## Features

### Public website

- Responsive landing page with clinic information and links to treatment details.
- Services, doctor profile, achievements, testimonials, contact, and appointment pages.
- Treatment information pages under `/info/[slug]`. These include information sourced from Wikipedia's REST API, cached for one day.
- Page-specific canonical URLs, titles, descriptions, Open Graph/Twitter cards, crawler directives, and a generated XML sitemap use `https://www.supriyahajela.in` as the primary host.
- Permanent redirects map known `/treatments/:slug` links to their current `/info/:slug` pages.
- Shared responsive navigation and footer; the admin portal uses its own layout and does not render the public navbar.
- Search metadata, Open Graph/Twitter metadata, and MedicalClinic JSON-LD are configured in the root layout.
- Appointment requests are submitted to the API. After success, the latest confirmation is saved in the current browser's local storage and can be reopened or printed from a popup using the browser's print dialog. The app does not generate a PDF.

### Admin portal

- Admin sign-in uses the single account provisioned in MongoDB. Public account creation is disabled.
- Appointments are grouped into expandable sections by requested date. The portal can view or delete appointments; it does not create or edit them.
- Gallery items and stories support create, edit, and delete operations.
- Gallery and story images are uploaded to Cloudinary from the portal. The API stores Cloudinary URLs and public IDs; the form does not ask admins to enter those values.
- Story records have an expiration date. Expired stories are excluded from the public list and MongoDB has a TTL index for expiration cleanup.

### Clinic contact details

- Address: Geetanjali Complex, Kotra Sultanabad, Bhopal, Madhya Pradesh 462001, India.
- Phone: +91 7777802361.
- Email: hajelahospital@gmail.com.

## Technology

- Next.js App Router with TypeScript and React.
- Tailwind CSS for styling, Framer Motion for animations, and Lucide/React Icons for icons.
- MongoDB with Mongoose for admin accounts, appointments, gallery records, and stories.
- Cloudinary for gallery and story image storage.
- `bcryptjs` for admin password verification.
- HMAC-signed admin session tokens in an HTTP-only cookie.

## Folder architecture

```text
app/
├── api/                         # Next.js Route Handlers
│   ├── appointments/            # Public appointment creation; admin list/item access
│   ├── auth/                    # Sign-in, session check, sign-out, disabled signup
│   ├── gallery/                 # Public gallery reads; admin writes
│   └── stories/                 # Public active-story reads; admin writes
├── about/page.tsx               # Doctor profile and qualifications
├── achievements/page.tsx        # Awards and achievements
├── admin/
│   ├── page.tsx                 # Admin route metadata and page entry
│   └── admin-dashboard.tsx      # Admin sign-in, navigation, lists, and forms
├── appointment/page.tsx         # Public appointment form and printable confirmation
├── sitemap.ts                   # XML sitemap of canonical public pages
├── robots.ts                    # Crawler rules and sitemap location
├── contact/page.tsx             # Clinic contact information
├── info/[slug]/page.tsx         # Dynamic treatment information pages
├── services/page.tsx            # Treatment and service overview
├── testimonials/page.tsx        # Patient testimonials
├── globals.css                  # Global styles and shared fixed-navbar spacing
├── layout.tsx                   # Root layout, fonts, metadata, and clinic JSON-LD
└── page.tsx                     # Homepage
components/
└── ui/
    ├── footer.tsx               # Shared public-site footer
    ├── navbar.tsx               # Fixed public-site navigation
    └── site-page.tsx            # Shared shell for content pages
controllers/                     # Server-side validation and database operations
├── appointment.controller.ts
├── auth.controller.ts
├── gallery.controller.ts
└── story.controller.ts
lib/
├── admin-session.ts             # Session signing and verification
├── api.ts                       # API validation, responses, and auth wrappers
├── cloudinary.ts                # Cloudinary upload and deletion helpers
├── db.ts                        # Cached Mongoose connection
├── image-upload-form.ts         # Multipart image upload parsing
└── seo.ts                       # Canonical host, page metadata, and treatment slugs
models/                          # Mongoose schemas
├── admin.model.ts
├── appointment.model.ts
├── gallery.model.ts
└── story.model.ts
public/                          # Static clinic images and branding
```

Public page content is primarily defined in its route components. Appointment, gallery, story, and admin account records are stored in MongoDB. Gallery and story image files are stored in Cloudinary, with their URLs and public IDs stored in MongoDB.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Clinic homepage |
| `/services` | Treatment and service overview |
| `/testimonials` | Patient testimonials |
| `/about` | Doctor profile and qualifications |
| `/achievements` | Awards and achievements |
| `/appointment` | Public appointment request form |
| `/contact` | Clinic contact information |
| `/info/ivf-treatment` | IVF information |
| `/info/icsi-iui` | ICSI and IUI information |
| `/info/pgt-genetic-testing` | PGT information |
| `/info/fertility-preservation` | Fertility preservation information |
| `/info/ai-semen-analysis` | AI semen analysis information |
| `/info/pcos-treatment` | PCOS information |
| `/info/laparoscopic-surgery` | Laparoscopic surgery information |
| `/info/high-risk-pregnancy` | High-risk pregnancy information |
| `/admin` | Admin sign-in and dashboard |

The public navbar links to the main site pages, the admin sign-in, and the contact section on the homepage. The dedicated `/contact` route is also available. The sitemap retains all six paths present in the existing production sitemap and adds the current contact and treatment information pages. The admin portal is excluded from indexing.

The established production site currently resolves to `https://www.supriyahajela.in`; the apex domain redirects to the `www` host. Keep this host and the existing public paths when deploying so canonical links and the sitemap agree with the ranked domain.

## API

All API endpoints are implemented as App Router Route Handlers under `app/api/`. Admin-only operations require a valid admin session cookie.

| Endpoint | Access | Methods |
| --- | --- | --- |
| `/api/auth/signin` | Public | `POST` |
| `/api/auth/session` | Public session status | `GET` |
| `/api/auth/signout` | Public | `POST` |
| `/api/auth/signup` | Disabled | `POST` returns `403` |
| `/api/appointments` | Public create; admin list | `POST`, `GET` |
| `/api/appointments/:id` | Admin read/delete | `GET`, `DELETE` |
| `/api/gallery` | Public read; admin create | `GET`, `POST` |
| `/api/gallery/:id` | Public read; admin update/delete | `GET`, `PATCH`, `PUT`, `DELETE` |
| `/api/stories` | Public active-story list; admin create | `GET`, `POST` |
| `/api/stories/:id` | Public read; admin update/delete | `GET`, `PATCH`, `PUT`, `DELETE` |

### Request details

- Send JSON for sign-in, appointment creation, and metadata-only gallery/story updates.
- Appointment creation requires `name`, `phone`, `email`, `date`, and `type`; `message` is optional. Supported types are `ivf`, `iui`, `consultation`, and `followup`. The requested date must be today or later.
- Gallery creation and image replacement use `multipart/form-data` with an `image` file. Gallery metadata fields are `caption`, `category`, and `description`.
- Story creation and image replacement use `multipart/form-data` with an `image` file. Story metadata includes required `expireAt` and optional `caption`.
- Images can be JPG, PNG, GIF, WebP, or AVIF, up to 10 MB. Uploads are stored in the `hajela/gallery` or `hajela/stories` Cloudinary folder. Replacing or deleting an image also attempts to remove the previous Cloudinary asset; failures are returned to the caller.
- Appointment list and item reads require admin access because they contain patient contact information. Admin appointment editing is not supported.

## Data models

- **Admin:** unique, normalized username; bcrypt-hashed password; admin role.
- **Appointment:** patient name, phone, email, requested date, appointment type, optional message, and timestamps.
- **Gallery:** Cloudinary URL and public ID, plus optional caption, category, and description.
- **Story:** Cloudinary URL and public ID, media type, creation and expiration dates, and optional caption. New admin uploads are images; the schema also recognizes legacy video records.

## Setup

### Requirements

- Node.js compatible with the installed Next.js version.
- npm.
- MongoDB database.
- Cloudinary account for gallery and story uploads.

### Install and configure

```powershell
npm ci
Copy-Item .env.example .env.local
```

Set the following values in `.env.local`:

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `ADMIN_SESSION_SECRET` | Yes | Random secret of at least 32 bytes for signing sessions |
| `CLOUDINARY_CLOUD_NAME` | Yes for uploads | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes for uploads | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes for uploads | Cloudinary API secret |

Generate a session secret with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Keep `.env.local` private and do not commit real credentials. The admin account must already be provisioned in MongoDB; public signup is disabled. The admin model hashes passwords when saved.

### Run and validate

```powershell
npm run dev
```

The development server is available at `http://localhost:3000`.

```powershell
npx tsc --noEmit
npm run lint
npm run build
npm start
```

`npm start` serves the production build and should be run after `npm run build`.

## Deployment notes

- Configure the environment variables in the deployment platform; do not rely on a committed `.env.local`.
- Keep `www.supriyahajela.in` as the canonical production host and preserve the apex-to-`www` redirect configured for the current domain.
- After deployment, verify `https://www.supriyahajela.in/robots.txt` and `https://www.supriyahajela.in/sitemap.xml`, then submit the sitemap in Google Search Console and Bing Webmaster Tools. Verify domain ownership there and monitor indexing and coverage reports.
- Review Search Console's indexed URLs and backlinks from the old site. Add explicit permanent redirects for any former URL paths not covered by the known treatment redirects; the lost source code means unknown legacy paths cannot be inferred safely.
- Use a Node.js server runtime for database and Cloudinary operations.
- MongoDB connections are reused across warm invocations through a cached Mongoose connection.
- Ensure the configured MongoDB account can read/write the application collections and that Cloudinary credentials can upload and delete assets.
