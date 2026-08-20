# Gipping Studios

> Bespoke web design and digital development studio based in Stowmarket, Suffolk, UK. Led by **Ndinashe Nyakunuwa** (Founder & Lead Developer).

---

## 🚀 Overview

Gipping Studios builds modern, ultra-fast websites and digital experiences tailored for Suffolk trades, independent businesses, and regional enterprises. Built with modern web standards, sleek typography, responsive layouts, and an end-to-end enquiry relay pipeline.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion (animations), Lucide Icons
- **Routing**: React Router v7
- **Backend / API**: Express 4 with `tsx`, Node.js ESM/CJS dual-build via `esbuild`
- **Serverless Handlers**: Compatible with Vercel (`/api/contact.ts`) and Netlify (`/netlify/functions/contact.ts`)
- **Integrations**:
  - **Supabase**: Edge Function enquiry ingestion (`/functions/v1/receive-enquiry`)
  - **Resend & SMTP**: Instant transactional lead notification emails
  - **Firebase Firestore**: Cloud sync and backup persistence
  - **Google Gemini API**: Server-side SEO metadata generator tool

---

## 📦 Project Structure

```
├── api/                     # Vercel serverless function entry points (/api/contact)
├── netlify/functions/       # Netlify serverless functions (/netlify/functions/contact)
├── src/
│   ├── components/          # Reusable UI components (Navbar, Footer, SEO Generator, etc.)
│   ├── lib/                 # Utilities and Firebase client configuration
│   ├── pages/               # Application views
│   │   ├── Home.tsx         # Studio overview, featured projects, process
│   │   ├── Services.tsx     # Package tiers and detailed offerings
│   │   ├── Portfolio.tsx    # Showcase of past client work & case studies
│   │   ├── About.tsx        # Story and vision of Ndinashe Nyakunuwa
│   │   └── Contact.tsx      # Interactive enquiry form & budget selector
│   ├── App.tsx              # Root routes and layout
│   ├── main.tsx             # React entry point
│   └── index.css            # Tailwind CSS v4 global styles
├── server.ts                # Full-stack Node.js server (development + production API)
├── package.json             # Scripts & dependencies
└── .env.example             # Documented environment variables
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```env
# ------------------------------------------------------------------------------
# Supabase Edge Function Integration (Lead Receiver)
# ------------------------------------------------------------------------------
RECEIVE_ENQUIRY_URL="https://phvqcwxzliepwxpnhqrh.supabase.co/functions/v1/receive-enquiry"
RELAY_INTEGRATION_KEY="your_supabase_relay_key"
VITE_SUPABASE_URL="https://phvqcwxzliepwxpnhqrh.supabase.co"
VITE_SUPABASE_ANON_KEY="your_supabase_anon_key"

# ------------------------------------------------------------------------------
# Email Notifications (Resend / SMTP)
# ------------------------------------------------------------------------------
RESEND_API_KEY="re_your_resend_api_key"
SENDER_EMAIL="gippingstudios@outlook.com"

# Optional SMTP Configuration
SMTP_HOST="smtp.resend.com"
SMTP_PORT="465"
SMTP_USER="resend"
SMTP_PASS="your_smtp_password_or_resend_key"

# ------------------------------------------------------------------------------
# AI & Gemini Features (Optional)
# ------------------------------------------------------------------------------
GEMINI_API_KEY="your_gemini_api_key"
```

---

## 💻 Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/gipping-studios.git
cd gipping-studios
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`.

### 3. Build for Production

```bash
npm run build
```

This builds the static React assets into `dist/` and bundles the Node server into `dist/server.cjs` via `esbuild`.

### 4. Start Production Server

```bash
npm start
```

---

## 📨 Lead & Enquiry Pipeline

When a user submits the form on `/contact`:

1. **Validation & Honeypot**: Server verifies required inputs and filters spam bots.
2. **Supabase Ingestion**: The lead is forwarded directly to the Supabase Edge Function (`receive-enquiry`) with authorization headers.
3. **Email Alert**: Resend dispatches a formatted notification to `gippingstudios@outlook.com`.
4. **Client Receipt**: The user receives a unique reference ID (e.g. `08b451e0-...`) and delivery confirmation.

---

## 🚢 Deployment

- **Vercel**: Deploy directly. The frontend is built from `dist/`, and `/api/contact.ts` handles serverless API requests.
- **Netlify**: Deploy with the included `netlify.toml` / `/netlify/functions/contact.ts`.
- **Node.js / Docker / Cloud Run**: Run `npm run build && npm start` on port `3000`.

---

## 👤 Contact & Author

- **Founder & Lead Developer**: Ndinashe Nyakunuwa
- **Location**: Stowmarket, Suffolk, United Kingdom
- **Email**: [gippingstudios@outlook.com](mailto:gippingstudios@outlook.com) / [nnyakunuwa@gmail.com](mailto:nnyakunuwa@gmail.com)
- **Website**: [gippingstudios.co.uk](https://gippingstudios.co.uk)
