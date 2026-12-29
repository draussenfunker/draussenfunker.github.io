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

  // theme-default 2.0.0-rc.144 moved shared code into @vuepress/theme-helper but
  // doesn't mark it for the server bundle; loaded from node_modules, it can't
  // resolve VuePress's @internal/* modules and rendering fails.
  bundler: viteBundler({
    viteOptions: { ssr: { noExternal: ["@vuepress/theme-helper"] } },
  }),

  // Links with an anchor: jump there as soon as the heading is in the page and
  // hold it there while images above it load, instead of the browser and the
  // app scrolling there seconds later. Stops as soon as the reader scrolls, taps
  // or presses a key (client.js reads __dfReaderMoved); if that happens before
  // the page has loaded, the anchor is dropped from the URL, or the browser
  // jumps back to it once the app's script has arrived. See client.js.
  head: [
    [
      "script",
      {},
      `(function(){var moved=false;window.__dfReaderMoved=false;["wheel","touchstart","keydown","mousedown"].forEach(function(e){addEventListener(e,function(){if(moved)return;moved=true;window.__dfReaderMoved=true;if(location.hash&&document.readyState!=="complete")history.replaceState(history.state,"",location.pathname+location.search)},{passive:true,capture:true})});if(!location.hash)return;var id;try{id=decodeURIComponent(location.hash.slice(1))}catch(e){return}function hold(){if(moved)return;var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"instant",block:"start"});if(document.readyState!=="complete")requestAnimationFrame(hold)}requestAnimationFrame(hold)})();`,
    ],
  ],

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
          { text: "Übersicht", link: "/diy/" },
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
