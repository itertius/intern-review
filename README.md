# Intern Review — CEDT 2026

Browse internship and co-op reviews written by Chula CEDT students (summer 2026), in the look of [witsanupong-kolakul.com](https://witsanupong-kolakul.com).

Live: https://intern-review.witsanupong-kolakul.com

- Fully static Next.js 16 + Tailwind 4 site. No database, no login.
- Data: `data/cedt_internship_review_2026.json` (exported from the "CEDT Internship Review 2026" sheet), normalized in `lib/reviews.ts`.
- One page per company (`/company/[slug]`), search and filters on the home page.
- Thai / English UI (review text stays as written), dark / light theme.

```bash
npm install
npm run dev
```

Unofficial. Each review is the personal opinion of the student who wrote it.

## License

Code: [MIT](LICENSE). The review data in `data/` is not covered; it belongs to the students who wrote it.
