# Ashish Agrawal – Personal Portfolio

A modern, responsive Next.js portfolio website built from the CV data.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: CSS Intersection Observer (no heavy deps)
- **Fonts**: Syne (display) + DM Sans (body) — Google Fonts
- **Icons**: Lucide React

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css      # Global styles, grain overlay, reveal animations
│   ├── layout.jsx       # Root layout + SEO metadata
│   ├── page.jsx         # Main page assembling all sections
│   └── data.js          # ← All CV content lives here
├── components/
│   ├── Navbar.jsx       # Sticky nav with active link detection
│   ├── Hero.jsx         # Hero with stats, CTA, decorative card
│   ├── TechStrip.jsx    # Scrolling marquee of technologies
│   ├── Skills.jsx       # Skill bars + tech table + tools tags
│   ├── Experience.jsx   # Timeline of work history
│   ├── Projects.jsx     # Project cards grid
│   ├── Contact.jsx      # Contact form + details + education
│   └── Footer.jsx       # Footer with nav links
├── tailwind.config.js
├── next.config.js
└── package.json
```

## 🛠️ Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## ✏️ Customisation

All content is centralised in **`app/data.js`** — edit that file to update:
- Personal info, email, phone
- Skills and proficiency percentages
- Work experience bullets
- Projects
- Education

## 🎨 Design System

| Token        | Value      | Usage              |
|--------------|------------|--------------------|
| `--accent`   | `#c8440c`  | CTA, highlights    |
| `--paper`    | `#f5f0e8`  | Light bg           |
| `--sidebar`  | `#1a1714`  | Dark sections      |
| `--ink`      | `#0d0d0d`  | Primary text       |
| `--muted`    | `#7a7065`  | Secondary text     |

## 📦 Deploy to Vercel

```bash
npx vercel --prod
```
