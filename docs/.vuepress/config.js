import { defineUserConfig } from "vuepress";
import { getDirname, path } from "vuepress/utils";
import { viteBundler } from "@vuepress/bundler-vite";
import { defaultTheme } from "@vuepress/theme-default";
import { registerComponentsPlugin } from "@vuepress/plugin-register-components";
import { socialSharePlugin } from "vuepress-plugin-social-share";

const __dirname = getDirname(import.meta.url);

// Activity pages for the <Posts> component (docs/.vuepress/components/Posts.vue):
// written to @temp/pages.js, only what the list needs.
const activityPagesPlugin = {
  name: "activity-pages",
  onPrepared: async (app) => {
    const pages = app.pages
      .filter((p) => p.path.startsWith("/aktivitaeten/"))
      .map((p) => ({ path: p.path, title: p.title, frontmatter: p.frontmatter }));
    await app.writeTemp("pages.js", `export const usePages = () => ${JSON.stringify(pages)}`);
  },
};

export default defineUserConfig({
  // Pull-request previews are served under /pr-<number>/ (see README, "Previews")
  base: process.env.DOCS_BASE || "/",
  lang: "de-DE",
  title: "Draussenfunker.de | QRV im Grünen",
  description:
    "Wir sind eine Gruppe von Funkamateuren, die sich mit dem Thema Funken im Freien beschäftigt.",

  bundler: viteBundler(),

  plugins: [
    activityPagesPlugin,
    socialSharePlugin(),
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, "./components"),
    }),
  ],

  theme: defaultTheme({
    sidebarDepth: 2,
    contributors: false,
    hostname: "https://draussenfunker.de",

    notFound: ["Sorry, etwas ist schief gelaufen."],
    backToHome: "Zurück zur Startseite",
    lastUpdatedText: "Aktualisiert am",

    navbar: [
      {
        text: "Start",
        link: "/",
      },
      {
        text: "Aktivitäten",
        link: "/aktivitaeten/",
      },
      {
        text: "Amateurfunk",
        link: "/amateurfunk/",
      },
      {
        text: "Mitmachen",
        link: "/mitmachen/",
      },
      {
        text: "Verein",
        link: "/verein/",
      },
      {
        text: "DIY",
        children: [
          "/diy/teleskop-viertelwellen-vertical",
          "/diy/efhw",
          "/diy/t2lt",
          "/diy/portabelrucksack",
          "/diy/mic-splitter-ft-891",
        ],
      },
      {
        text: "FAQ",
        link: "/faq/",
      },
      {
        text: "Impressum",
        link: "/impressum",
      },
    ],
  }),
});
