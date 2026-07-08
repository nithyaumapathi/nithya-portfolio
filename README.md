# Nithya Umapathi — Portfolio

Multi-page portfolio with separate routes for:

- Home
- About
- Projects
- Skills & Technologies
- Blog (with post pages)
- Contact

## Run locally

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

The production output is generated in `build/`.

## Deploy to AWS (S3 + CloudFront)

### 1) Upload build output to S3

- Create an S3 bucket (or use an existing one)
- Upload the contents of `build/` to the bucket

### 2) Configure CloudFront

- Origin: your S3 bucket
- Viewer protocol policy: Redirect HTTP to HTTPS
- Default root object: `index.html`

### 3) React Router (important for deep links)

Because this is a single-page app, routes like `/projects` need CloudFront to fall back to `index.html`.

In CloudFront, set **Custom error responses**:

- 403 → `/index.html` (Response code: 200)
- 404 → `/index.html` (Response code: 200)

## Update content

All portfolio content is centralized here:

- `src/content/siteData.js`
- `src/content/blogPosts.js`

Resume file (download button):

- `public/Nithya-Umapathi-Resume.pdf`
