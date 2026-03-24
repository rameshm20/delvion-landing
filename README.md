# Delvion.ai — Landing Page

AI-Powered Supply Chain & Procurement Intelligence Platform

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Node.js** 18.17+ (recommended: 20.x)
- **npm** or **yarn**

### Setup

```bash
# 1. Clone or extract the project
cd delvion-landing

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production locally

```bash
npm run build
npm run start
```

---

## 🌐 Deploy to Vercel

### Method 1: Via GitHub (Recommended)

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Delvion.ai landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/delvion-landing.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign up/log in with your GitHub account
   - Click **"Add New Project"**
   - Import your `delvion-landing` repository
   - Vercel auto-detects Next.js — no configuration needed
   - Click **"Deploy"**
   - Your site will be live at `https://delvion-landing.vercel.app` within minutes

3. **Auto-deploys:** Every push to `main` will automatically redeploy.

### Method 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow the prompts)
vercel

# Deploy to production
vercel --prod
```

---

## 🔗 Connect Your Custom Domain (delvion.ai)

### Step 1: Buy the domain on Namecheap
- Go to [namecheap.com](https://namecheap.com)
- Search for `delvion.ai` and purchase it

### Step 2: Add domain in Vercel
1. Go to your Vercel project dashboard
2. Navigate to **Settings → Domains**
3. Enter `delvion.ai` and click **Add**
4. Vercel will show you DNS records to configure

### Step 3: Configure DNS on Namecheap
1. Log in to Namecheap → **Domain List** → click **Manage** on `delvion.ai`
2. Go to **Advanced DNS** tab
3. **Delete** any existing A records and CNAME records
4. Add the following records:

   | Type    | Host | Value              | TTL       |
   |---------|------|--------------------|-----------|
   | A       | @    | 76.76.21.21        | Automatic |
   | CNAME   | www  | cname.vercel-dns.com | Automatic |

5. Save changes

### Step 4: Verify in Vercel
- Go back to Vercel → **Settings → Domains**
- Wait 5-30 minutes for DNS propagation
- Vercel will automatically issue an SSL certificate
- Your site will be live at **https://delvion.ai**

### Optional: Add www redirect
In Vercel domain settings, add `www.delvion.ai` as well. Vercel will auto-redirect `www` to the root domain.

---

## 📁 Project Structure

```
delvion-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles + Tailwind
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Home page
│   │   ├── about/page.tsx      # About page
│   │   ├── contact/page.tsx    # Contact page
│   │   └── features/page.tsx   # Features detail page
│   └── components/
│       ├── Navbar.tsx           # Navigation bar
│       ├── Hero.tsx             # Hero section with dashboard preview
│       ├── SocialProof.tsx      # Stats + trusted-by logos
│       ├── Features.tsx         # Feature grid
│       ├── HowItWorks.tsx       # 3-step process
│       ├── AIShowcase.tsx       # AI agent terminal demo
│       ├── Testimonials.tsx     # Customer testimonials
│       ├── Pricing.tsx          # Pricing plans
│       ├── FAQ.tsx              # Accordion FAQ
│       ├── CTA.tsx              # Call-to-action banner
│       ├── Footer.tsx           # Site footer
│       └── ScrollReveal.tsx     # Scroll animation wrapper
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── next.config.js
└── package.json
```

## 🛠 Tech Stack

- **Next.js 14** — React framework with App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Animations
- **Lucide React** — Icons
- **Cabinet Grotesk + Satoshi** — Typography (via Fontshare)

## 📝 Customization

- **Colors:** Edit `tailwind.config.js` → `theme.extend.colors`
- **Content:** Edit component files in `src/components/`
- **Metadata/SEO:** Edit `src/app/layout.tsx`
- **Contact info:** Update `Footer.tsx` and `contact/page.tsx`
- **Pricing:** Edit `src/components/Pricing.tsx`

---

Built with ❤️ for Delvion.ai
