# Scope

This repository holds the website for the ham radio group "Draussenfunker".

## Setup

Install Node.js 26 (LTS).

Run `npm install` to install the required packages.
Run `npm run dev` to start the local development environment.
Push to `main` branch to deploy the website.

## Editing

Vuepress uses Markdown. Documentation on how to use it, is readily avaible.
You can use Frontmatter to change layout and other settings per page: [https://v2.vuepress.vuejs.org/reference/default-theme/frontmatter.html](https://v2.vuepress.vuejs.org/reference/default-theme/frontmatter.html)

Inside the `docs` folder, you'll find several files and folders.
The file `docs/blog/helloworld.md` will be rendered to `/blog/helloworld`, the `docs/blog/readme.md` will be rendered to `/blog/`

Images and other assets can be placed into the public dir. `docs/.vuepress/public/images/example.png` and be accessed in the browser via `/images/example.png`.

### Anchor links (`docs/.vuepress/client.js`)

VuePress only scrolls to the heading in a link like `…html#die-gipfelbesteigung` once its app has loaded, smoothly, and even if the reader has already scrolled; on a slow connection that is seconds after the page is readable. The inline script in `config.js` (`head`) jumps there as soon as the HTML arrives, and `client.js` keeps the app from scrolling again.

`config.js` also bundles `@vuepress/theme-helper` for the server render (`ssr.noExternal`): theme-default 2.0.0-rc.144 doesn't, and the build fails with `Cannot find package '@internal/routes'`.

## Contribution
Piece of cake:
- File an issue
- File a corresponding pull request
- "I don't know what a pull request is!": Just file an issue, we will take good care of you. :)

### Previews

Every pull request gets a preview at `https://preview.draussenfunker.de/pr-<number>/`.
About 6 minutes after you push, a comment with the link appears in the pull request; it is
updated with every new commit. Previews of closed pull requests are deleted once a day.

- If you have not contributed before, a maintainer first looks at the changes and adds the
  label `vorschau`; the preview follows a few minutes later.
- Previews are not indexed by search engines and are not the official website.
- How it works: `.github/workflows/pr-preview-build.yml` builds the pull request without any
  access rights, `.github/workflows/pr-preview-deploy.yml` copies the result to branch
  `pr-previews`, which the association's server publishes.
- Links in raw HTML must not start with `/` (they would point to the live site); use
  Markdown links or relative paths.

### Setting up a Development Environment to contribute

#### Methode #1
tl;dr:
- clone the repository
- run "npm install"
- run "npm run dev"

#### Methode #2 
You got a docker environment running anyway? Lovely:
- run docker compose up
