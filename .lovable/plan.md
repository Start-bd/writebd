## Audit findings — `20-BLOG-POSTS-COMPLETE.md`

**Strengths**
- Clear bilingual split (10 BN + 10 EN), real keyword volumes, slug per post, internal links to existing tools.
- Outlines map well to existing tool pages (Blog Ideas, Headline, Meta Description, etc.).

**SEO issues to fix during generation**
1. **Slug language mismatch** — Bengali posts use Banglish slugs (`/blog/bangla-blog-likhe-ay`). Good for Latin URLs; will keep, but add `hreflang` + Bengali `<title>` so Google indexes both languages.
2. **Year drift** — outlines say "2024/2025"; current date is May 2026. All 5 posts will be dated/refreshed to 2026 to avoid stale signals.
3. **Missing meta descriptions, JSON-LD Article, breadcrumb schema, FAQ schema** in outlines — required on every post.
4. **No canonical/OG images defined** — will reuse existing `og-image.png` and set canonical via `MetaTags`.
5. **Thin internal-link plan** — outlines list 2–3 tool links; will add 4–6 contextual links per post (tools + related blog posts) to strengthen topical authority.
6. **No author schema, no reading-time, no word count tracking** in `BlogPostData` interface — current shape supports it via `readTime` only; sufficient.
7. **CTA missing** — every post needs a tool CTA block (already a brand pattern).

## Top 5 posts to generate (highest search volume, mixed language)

| # | Slug | Lang | Target KW | Vol/mo |
|---|------|------|-----------|--------|
| 1 | `seo-ki-bangla-guide` | BN | এসইও কি | 8,100 |
| 2 | `chatgpt-bangla-use` | BN | ChatGPT বাংলা | 5,400 |
| 3 | `freelancing-shuru-korbo-kivabe` | BN | ফ্রিল্যান্সিং কিভাবে শুরু করব | 4,400 |
| 4 | `ai-writing-tools-bangladesh-2026` | EN | AI writing tools Bangladesh | 1,300 |
| 5 | `how-to-write-blog-post-bangladesh` | EN | how to write a blog post | 6,600 |

(Posts 1, 4 already have stub entries in `Blog.tsx` / `BlogPost.tsx` — will be replaced with full 1,500–2,000 word content under the same slugs to avoid breaking links.)

## Implementation approach

**Generation (server-side, Lovable AI)**
- Run a one-off Node script using `@ai-sdk/openai-compatible` against Lovable AI Gateway (`google/gemini-2.5-pro` for quality, BN-aware).
- Per-post prompt: outline + WriteBD brand voice + SEO rules (1,500–2,000 words, H2/H3 hierarchy, target KW density 1–1.5%, LSI keywords, internal links to `/tools/*` and 2 related posts, FAQ section with 5 Q&As, conclusion CTA).
- Output structured JSON: `{ title, titleBn, excerpt, excerptBn, metaDescription, keywords, faqs, content[] }`.
- Write each post to `/mnt/documents/blog/<slug>.md` for download.

**In-app integration**
- Update `BlogPostData` interface in `src/pages/resources/BlogPost.tsx` to add: `metaDescription`, `keywords`, `faqs[]` (optional, backward compatible).
- Add the 5 posts to `blogPostsData` array (replace 2 existing stubs, add 3 new).
- Add matching summary entries in `src/pages/resources/Blog.tsx` `blogPosts` array (so they appear in the index).
- In `BlogPost.tsx`, render via existing markdown-ish paragraph loop; add new sections:
  - `MetaTags` from `@/components/SEO` (title, description, keywords, canonical, OG, hreflang).
  - JSON-LD `Article` + `BreadcrumbList` + `FAQPage` schema (use existing `ArticleStructuredData`, `BreadcrumbStructuredData`, `FAQStructuredData` from `src/components/SEO`).
  - FAQ accordion at bottom of post when `faqs` present.
  - CTA card linking to relevant tool.
- Update `public/sitemap.xml` with the 5 slugs (with `lastmod=2026-05-11`, `changefreq=monthly`).

**Files to change**
- `src/pages/resources/BlogPost.tsx` — interface + 5 entries + FAQ/JSON-LD render
- `src/pages/resources/Blog.tsx` — 5 listing entries
- `public/sitemap.xml` — add URLs
- `/mnt/documents/blog/*.md` — 5 markdown exports (artifacts)
- `scripts/generate-blog-posts.ts` (or `/tmp/`) — one-off generator (kept in /tmp, not committed)

**SEO checklist applied per post**
- Single H1 = title; H2/H3 hierarchy
- Meta title <60 chars, meta desc <160 chars
- Target KW in title, H1, first 100 words, URL, meta desc, 2 H2s
- 1,500–2,000 words, ~1.2% KW density, semantic LSI terms
- 4–6 internal links (tools + related posts), 2 external authority links
- Alt text guidance for images (no inline images yet — placeholder)
- FAQ schema (5 Q&As), Article schema, BreadcrumbList schema
- Canonical URL, OG image, Twitter card, hreflang en/bn
- CTA to relevant WriteBD tool

**Verification after build**
- Open `/blog/seo-ki-bangla-guide` and one English slug in preview, confirm meta tags and JSON-LD render.
- Validate sitemap.xml.
- Confirm word counts ≥1,500 in each generated markdown.

**Out of scope** (will note for follow-up)
- Posts 6–20 (can run again with same script).
- Hero images per post (would need imagegen run; can add if you want).
- Auto-translation of EN posts to BN or vice-versa.
