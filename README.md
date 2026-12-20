# XPipe Documentation

The sources of the XPipe documentation site.

This is a Next.js application built with Fumadocs. To install the dependencies and run a development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 with your browser to see the result.

## Content

The pages are MDX files in `content/`. Folders in parentheses like `(guide-section)` only group pages in the sidebar
and are not part of the URL, the sidebar order is defined by their `meta.json` files.

## API reference

The pages in `content/api` are generated from the OpenAPI document in `public/openapi.yaml`. After changing it,
regenerate them with:

```bash
node scripts/generate-openapi.mjs
```

## PTB docs

You can find the release documentation in the `master` branch and the PTB documentation for the next release in the `ptb` branch.

## Learn More

To learn more about Next.js and Fumadocs, take a look at the following
resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js
  features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Fumadocs](https://www.fumadocs.dev) - learn about Fumadocs
