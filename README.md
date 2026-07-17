# MindpageReads Web Application

Official web platform for the **[MindpageReads YouTube Channel](https://www.youtube.com/@MindpageReads)** — delivering visual animated book summaries, key mental models, actionable takeaways, and affiliate reading recommendations.

---

## 🚀 Key Features

- **Monetization & Affiliate Integration**: Amazon Associates & Audible direct buy buttons with compliant FTC affiliate disclosure banners and automated link attributes (`rel="sponsored nofollow noopener"`).
- **SEO & Organic Discovery Engineering**:
  - `Schema.org` structured JSON-LD data (`Book`, `VideoObject`, `AggregateRating`, `Offer`).
  - Automated `sitemap.xml`, `robots.txt`, and RSS feed (`/feed.xml`).
  - OpenGraph images, Twitter card metadata, and dynamic canonical tags.
- **Content System (MDX & Frontmatter)**: Local Markdown / MDX files with YAML metadata schema for maintainable, version-controlled book summaries.
- **Embedded YouTube Video Player**: Custom responsive video modal/embed container linking YouTube videos directly to detailed book summary notes.
- **Instant Client Search & Filtering**: Fast multi-field fuzzy search across titles, authors, categories, key takeaways, and tags.
- **Dual Light/Dark Theme**: Smooth theme switching using Tailwind CSS and `next-themes`.
- **Responsive & Accessible UI**: Mobile drawer navigation, semantic HTML tags, accessible ARIA landmarks.

---

## 🏛️ Software Developer & Engineering Principles Applied

This project adheres strictly to principles from *Software Engineering* and *The Pragmatic Programmer*:

1. **SOLID Design Principles**:
   - **Single Responsibility (SRP)**: Data fetching (`lib/books.ts`), SEO metadata generation (`lib/seo.ts`), YouTube video data (`lib/youtube.ts`), theme management, and UI components are neatly decoupled.
   - **Open/Closed (OCP)**: Components accept extension props and variants without modifying core rendering logic.
   - **Interface Segregation (ISP)**: Crisp TypeScript interfaces (`Book`, `BookFrontmatter`, `AffiliateLinks`, `CategoryInfo`).
   - **Dependency Inversion (DIP)**: Abstracted content loaders make swapping MDX for a CMS or Database seamless in the future.
2. **DRY (Don't Repeat Yourself)**: Shared UI primitives (`BookCard`, `AffiliateButtons`, `YouTubeEmbed`, `SearchBar`) reuse logic across all routes.
3. **Clean Code & Architecture**: Clean folder structure dividing domain logic (`lib/`), components (`components/`), types (`types/`), and App Router pages (`app/`).
4. **Performance Optimization**: Next.js 14 Static Site Generation (SSG) with optimized image remote patterns for blazingly fast global page loads.

---

## 🛠️ Project Structure

```
mindpagereads/
├── content/
│   └── books/                 # MDX / Markdown book summaries with YAML frontmatter
├── src/
│   ├── app/                   # Next.js App Router (pages, metadata, layout, sitemap, rss)
│   ├── components/            # Modular React UI components
│   │   ├── books/             # BookCard, AffiliateButtons, BooksDirectory
│   │   ├── layout/            # Navbar, Footer, ThemeToggle, FooterNewsletterForm
│   │   ├── monetization/      # AffiliateDisclaimer, NewsletterBanner
│   │   ├── search/            # SearchBar
│   │   ├── videos/            # YouTubeEmbed
│   │   └── providers/         # ThemeProvider
│   ├── lib/                   # Domain logic (books loader, SEO generators, YouTube data)
│   └── types/                 # TypeScript type definitions
├── tailwind.config.ts         # Custom Tailwind theme and colors
├── tsconfig.json              # TypeScript configuration with @/* path aliases
└── README.md
```

---

## 💻 Getting Started Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Type Checking**:
   ```bash
   npx tsc --noEmit
   ```

---

## 📊 YouTube Channel Link

- **YouTube**: [@MindpageReads](https://www.youtube.com/@MindpageReads)
