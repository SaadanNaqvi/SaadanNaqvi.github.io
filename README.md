# saadannaqvi.github.io

My portfolio and blog, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # local site, shows drafts
npm test         # checks the homepage simulation
npm run deploy   # builds and pushes to the gh-pages branch
```

## Writing a post

Add a Markdown file to `src/content/writing`. The file name becomes the address. `first-post.md` shows the format. Posts with `draft: true` only appear in `npm run dev`.

## Editing projects

The project list is in `src/projects.ts`.
