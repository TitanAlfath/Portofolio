# DESIGN SYSTEM & UI/UX GUIDELINES - TITAN ALFATAH
**Philosophy:** Editorial Minimalist, Architectural Clarity, Human-Centric Identity.  
**Tone:** Intellectual, Serious, Meticulous, Authoritative, Contemporary.  

---

## 1. Aesthetic Anti-Patterns (Explicitly Prohibited)

- ❌ NO neon glows, cyber glow buttons, or rainbow gradients.
- ❌ NO heavy glassmorphism with exaggerated blur and chromatic aberration.
- ❌ NO random decorative floating shapes, spinning stars, or particle canvases.
- ❌ NO generic "AI landing page" templates with centered floating cards everywhere.
- ❌ NO excessive or distracting entrance animations that slow down reading.

---

## 2. Color Palette & Semantic Tokens

Desain didominasi monokromatis editorial (hitam, abu-abu pekat, putih) dengan aksen biru *Architectural Azure* yang digunakan secara sangat selektif (CTA penting, active state, indikator status rilis).

### Light Mode
- **Canvas / Background:** `#FFFFFF` (Pure White) and `#F8FAFC` (Slate 50)
- **Surface / Card Background:** `#FFFFFF` (bordered with subtle 1px `#E2E8F0`)
- **Primary Text:** `#0F172A` (Slate 900 - Deep Charcoal)
- **Secondary / Muted Text:** `#475569` (Slate 600)
- **Border / Divider:** `#E2E8F0` (Slate 200)
- **Brand Accent Blue:** `#0284C7` (Sky 600) / `#0369A1` (Sky 700 - Hover)
- **Badge Accent:** Background `#F0F9FF` (Sky 50), Border `#BAE6FD`, Text `#0369A1`

### Dark Mode
- **Canvas / Background:** `#090A0F` (True Deep Obsidian)
- **Surface / Elevation 1:** `#11131A` (Card/Sidebar)
- **Surface / Elevation 2:** `#1A1D27` (Dropdown/Modal)
- **Primary Text:** `#F8FAFC` (Slate 50)
- **Secondary / Muted Text:** `#94A3B8` (Slate 400)
- **Border / Divider:** `#1E2330` (Slate 800)
- **Brand Accent Blue:** `#38BDF8` (Sky 400) / `#0EA5E9` (Sky 500)
- **Badge Accent:** Background `#082F49`, Border `#0369A1`, Text `#7DD3FC`

---

## 3. Typography Scale & Hierarchy

- **Primary Typeface:** `Inter` or System Sans-Serif (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)
- **Monospace Accent:** `"JetBrains Mono", "Fira Code", monospace` (Digunakan untuk badge kategori, metadata tanggal, git commit hash, status tag)

### Typographic Scales:
- **Display 1 (Hero Title):** `clamp(2.5rem, 5vw, 4.5rem)` | Font-weight: `700` | Tracking: `-0.03em` | Leading: `1.1`
- **Heading 1 (Page Title):** `clamp(2rem, 3.5vw, 3rem)` | Font-weight: `700` | Tracking: `-0.025em`
- **Heading 2 (Section Title):** `1.75rem (28px)` | Font-weight: `600` | Tracking: `-0.02em`
- **Heading 3 (Card / Item Title):** `1.25rem (20px)` | Font-weight: `600` | Tracking: `-0.01em`
- **Body Large (Lead Intro):** `1.125rem (18px)` | Font-weight: `400` | Leading: `1.7`
- **Body Standard:** `1.0rem (16px)` | Font-weight: `400` | Leading: `1.6`
- **Small / Metadata:** `0.875rem (14px)` | Font-weight: `500` | Tracking: `0.01em`
- **Caption / Tag:** `0.75rem (12px)` | Font-weight: `600` | Monospace uppercase

---

## 4. Layout & Grid Principles

1. **Max Container Width:** `1200px` (`max-w-7xl` with `px-6 md:px-12`)
2. **Editorial Asymmetry:** Kombinasi tata letak 2 kolom editorial (sidebar metadata di sebelah kiri/kanan, konten utama di kolom luas).
3. **Structured Dividers:** Garis pemisah horizontal halus (`border-t border-slate-200 dark:border-slate-800`) untuk memisahkan bagian secara elegan.
4. **Spacing Rhythm:** Kelipatan 4px/8px (`space-y-6`, `gap-8`, `py-16`, `py-24` untuk ritme ruang napas).
5. **Image Ratio:** Rasio aspek standar dokumentasi (`16:9`, `4:3`, `3:2`) dengan bingkai halus dan caption yang mendeskripsikan konteks asli.

---

## 5. Interactive Components & Micro-interactions

- **Buttons:** 
  - *Primary:* Solid deep obsidian (dark) / crisp white (light) dengan kontras tinggi, border halus, teks bold.
  - *Secondary / Ghost:* Subtle border, background transparent, hover fill minimal.
- **Form Controls:** Clean input fields with 1px border, zero shadow, focused border accent with subtle ring.
- **Animations:** 
  - Durasi pendek (150ms - 250ms), timing function `ease-out`.
  - Hanya digunakan untuk: hover subtle transform (-1px atau opacity), drawer/modal mounting, dan tab transition.
- **Empty & Error States:** Pesan yang sopan, informatif, dan memiliki panduan aksi yang jelas.
