export const blogPosts = [
  {
    slug: "deploy-react-to-s3-cloudfront",
    title: "Deploy a React portfolio to S3 + CloudFront (with a clean URL setup)",
    date: "2026-02-28",
    tags: ["AWS", "S3", "CloudFront", "Deployment"],
    excerpt:
      "A practical checklist I use to deploy a static React portfolio with HTTPS, caching, and fast global delivery.",
    body: `
## Why this setup

For a portfolio, you usually want:

- Fast load times for recruiters (global edge caching)
- HTTPS by default
- A simple deployment workflow

S3 + CloudFront is perfect for that.

## Checklist

### 1) Build the app

\`\`\`bash
npm run build
\`\`\`

### 2) Upload to S3

- Create an S3 bucket
- Enable static website hosting (optional when using CloudFront)
- Upload the \`build/\` contents

### 3) CloudFront distribution

- Origin: your S3 bucket
- Viewer protocol: Redirect HTTP to HTTPS
- Default root object: \`index.html\`

### 4) SPA routing (important)

If you use React Router, configure CloudFront to return \`/index.html\` for 403/404 so routes like \`/projects\` work.

## What I’d improve next

- Add CI/CD with GitHub Actions
- Invalidate CloudFront only when needed
- Add performance budgets (Lighthouse)
`,
  },
  {
    slug: "testing-mindset-fullstack",
    title: "A testing-first mindset as a full-stack developer",
    date: "2026-02-20",
    tags: ["Testing", "Automation", "Quality"],
    excerpt:
      "How I think about confidence: unit tests, API tests, UI checks, and the small habits that prevent production issues.",
    body: `
## What “good testing” means in real projects

For me, it’s not just writing tests—it's building confidence in changes.

## My baseline layers

- **Unit tests**: quick feedback for core logic
- **API tests**: contract + regression checks (Postman / Rest-Assured)
- **UI automation**: only for the user-critical flows (Selenium/TestNG)

## Small habits that help a lot

- Keep tests readable and deterministic
- Prefer API tests over brittle UI tests when possible
- Track flaky tests and fix the root cause quickly
`,
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug);
}

