# Snezhana Dosinova · Frontend Developer

An English-language portfolio for frontend and React developer applications. Built with React, TypeScript, Vite, and Tailwind CSS. The site includes six personal projects, professional experience, contact links, and the original downloadable CV.

## Develop with Docker

From this directory, run the command below with Docker Desktop or Docker Engine and Docker Compose running.

```sh
docker compose up --build dev
```

Open http://localhost:5173. Vite updates the browser when you save changes in `src/`, `public/`, or `index.html`. Use `docker compose up -d dev` to leave it running in the background. Rebuild after changing dependencies or build configuration. Stop the service with Ctrl+C or `docker compose down`.

## Run the production container

```sh
docker compose --profile production up --build production
```

Open http://localhost:8080. The multi-stage Dockerfile type-checks and builds the app, then serves the result with unprivileged Nginx.

## Develop without Docker

Use Node.js 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

The build output is `dist/`. For Vercel, use the Vite preset, set the build command to `pnpm build`, and use `dist` as the output directory.

## Check before publishing

Run `pnpm build` to type-check and build the site. Open the production preview with `pnpm preview` or use the production Docker container above. Check the layout on desktop and mobile, tab through the main controls, and verify the CV download, project and contact links, and Copy email action.


## SEO and accessibility

The production build renders the React page to HTML and hydrates it in the browser. The main content, links, and project descriptions and implementation details work with JavaScript disabled. The HTML includes a descriptive title, meta description, Open Graph metadata, and ProfilePage structured data.

Set `SITE_URL=https://sdosinova.com` in the production build environment. Vercel can supply it in its project environment settings. Docker Compose forwards it as a build argument. This enables the canonical link, Open Graph URL, and sitemap. A root deployment also gets a robots.txt that references the sitemap.

The interface targets WCAG 2.1 AA with semantic landmarks, a skip link, keyboard navigation, visible focus, responsive reflow, and descriptive link names. The decorative illustrations are hidden from assistive technology. The original PDF is served as supplied.

## Update content

Edit `src/content.ts` for contact details, projects, experience, and skills. Projects can supply a screenshot in the optional `screenshot` field. Store optimized images in `public/` and include descriptive alt text and intrinsic dimensions. Projects can include a GitHub repository and a live demo when public links are available. Use the optional `demo` field for a verified public deployment.

The original PDF in `public/` is copied into the static build and includes the phone number printed on the CV. Replace the PDF with the version you want to share before publishing.

Technology logos come from [Devicon](https://github.com/devicons/devicon/tree/v2.17.0) and [Simple Icons](https://github.com/simple-icons/simple-icons/tree/15.0.0). Technology symbols are from Lucide.

## Analytics

Add sdosinova.com as a website in Umami Cloud. Set its public Website ID as `VITE_UMAMI_WEBSITE_ID` in the Vercel Production environment, then redeploy. The tracker loads only on sdosinova.com in a production build with this variable set.

Umami records page views, CV download clicks, project demo and repository clicks (with project IDs), contact clicks, and successful email copies. The visible-30s and visible-60s events mark cumulative time with the browser tab visible after the tracker loads.
