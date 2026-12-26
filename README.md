# Lamia Fatiha – Portfolio

My personal portfolio: who I am, where I have worked, and the projects I have helped build.

**[View the live site](https://lamia-xeon.github.io/lamia-fatiha/)** · [LinkedIn](https://www.linkedin.com/in/lamia-fatiha/) · [Download my CV](public/Lamia_Fatiha_CV.pdf)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.webp">
  <img src="docs/preview-light.webp" alt="Home page of the portfolio, with the headline “Software engineer.” next to a phone showing a short profile">
</picture>

## What is on the site

- **Home page** with sections for About, Experience, Projects, Skills, Education, Activities and Contact
- **A page for each project** with its features, technology and screenshots shown in phone frames
- **Light and dark themes**, following the visitor's device until they choose one
- **Interactive details**, such as grid lines that follow the cursor and a back-to-top button that shows reading progress
- **Accessibility**: keyboard support, a skip link, and no motion for visitors who have turned animations off
- **Search engine support**: page titles and descriptions, a sitemap and structured data

## Projects shown

| Project | What it is |
| --- | --- |
| [PocketX ERP](https://lamia-xeon.github.io/lamia-fatiha/projects/pocketx/) | Business application for HR, sales, purchase, orders and supply chain |
| [Think & Learn](https://lamia-xeon.github.io/lamia-fatiha/projects/think-and-learn/) | Offline thinking-skills game for children aged 5–12 |
| [Count & Learn](https://lamia-xeon.github.io/lamia-fatiha/projects/count-and-learn/) | Number-learning game with progress tracking |
| [Pop & Learn](https://lamia-xeon.github.io/lamia-fatiha/projects/pop-and-learn/) | Offline letters and spelling game for children aged 3–7 |

## Built with

- [Next.js](https://nextjs.org/) (App Router) and [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Motion](https://motion.dev/) for animation
- [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/) for icons
- GitHub Actions and GitHub Pages for hosting

## Run it locally

You need [Node.js](https://nodejs.org/) 20.9 or newer. The deployment uses version 24.

```bash
git clone https://github.com/lamia-xeon/lamia-fatiha.git
cd lamia-fatiha
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development and reloads as you edit |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run build` | Creates a production build |

## Project structure

```text
.github/workflows/   Deployment to GitHub Pages
docs/                Images used in this README
public/              Files served as they are: CV, photo, app icons, screenshots
src/
  app/               Pages, global styles, sitemap and robots file
  components/
    layout/          Navigation bar and footer
    projects/        Project cards, details pages and screenshot viewer
    sections/        Sections of the home page
    ui/              Shared pieces such as buttons, icons and animations
  data/              Most of the site's text
  lib/               Finds each project's screenshots at build time
  types/             Shared TypeScript types
```

## Update the content

| To change | Edit |
| --- | --- |
| Introduction, About text, contact details, menu | `src/data/profile.ts` |
| Work experience | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Activities | `src/data/leadership.ts` |
| Text on the PocketX page | `src/components/projects/PocketXStudy.tsx` |
| Headline, and the Stack tab on the phone | `src/components/sections/Hero.tsx` and `HeroPhone.tsx` |
| Colours for both themes | The top of `src/app/globals.css` |
| CV | Replace `public/Lamia_Fatiha_CV.pdf`, keeping the same file name |

### Screenshots

Put images in `public/images/projects/<slug>/`, where `<slug>` is the project's `slug` in `src/data/projects.ts`. No code changes are needed.

- They appear in file-name order: `1.png`, `2.png`, `3.png` and so on.
- The first image is used on the home page. The first three appear at the top of the project's page.
- Portrait images of 720 × 1600 pixels fit the phone frame exactly.
- Everything in `public/` can be seen by anyone, so check images for real names, phone numbers and business data first.

### Add a game

1. Add an entry to `games` in `src/data/projects.ts`.
2. Add a square icon at `public/images/icons/<slug>.png`.
3. Add its screenshots as described above.

Its card, details page and sitemap entry are created automatically. To show an icon beside a new feature or technology, add its name to `src/components/ui/NamedIcon.tsx`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages, using [`deploy.yml`](.github/workflows/deploy.yml). In a new repository, first open **Settings → Pages** and set **Source** to **GitHub Actions**.

GitHub Pages serves the site from `/lamia-fatiha`. If the repository is renamed, update that path in `next.config.mjs` and the address in `src/data/profile.ts`.

To try the same build locally:

```bash
# macOS, Linux or Git Bash
GITHUB_PAGES=true npm run build
```

```powershell
# Windows PowerShell
$env:GITHUB_PAGES = "true"; npm run build; Remove-Item Env:GITHUB_PAGES
```

The finished site is written to `out/`.

The site can also be hosted at the root of a domain, for example on Vercel. Leave `GITHUB_PAGES` unset there, and set `NEXT_PUBLIC_SITE_URL` to the site's full address so that the sitemap and shared links are correct.
