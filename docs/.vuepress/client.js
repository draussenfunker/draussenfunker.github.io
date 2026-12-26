import { defineClientConfig } from "vuepress/client";

// Opening a link with an anchor (e.g. /aktivitaeten/…html#die-gipfelbesteigung):
// VuePress only scrolls there once the app has loaded (vue-router's scroll
// restoration, `element.scrollIntoView()`), smoothly (the theme sets
// `scroll-behavior: smooth`), and even if the reader has scrolled in the
// meantime. On a slow connection that is seconds after the page is readable.
//
// The inline script in config.js `head` jumps there as soon as the HTML
// arrives. Here, on the first load, the app's scroll is an instant jump too,
// and none at all once the reader has scrolled, tapped or pressed a key.
// Navigation inside the site is unchanged.
export default defineClientConfig({
  enhance({ router }) {
    if (__VUEPRESS_SSR__) return;

    // Ends with the reader's first navigation (link, back/forward); the
    // sidebar's hash updates while scrolling don't count (replace, same path).
    let firstLoad = true;
    router.beforeEach((to, from) => {
      if (from.matched.length > 0 && to.path !== from.path) firstLoad = false;
    });
    window.addEventListener("popstate", () => (firstLoad = false), { once: true });

    // Set by the inline script in config.js `head`.
    const readerHasMoved = () => window.__dfReaderMoved === true;
    const target = (hash) => {
      if (!hash) return null;
      try {
        return document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return null;
      }
    };

    const nativeScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (...args) {
      if (firstLoad && this === target(location.hash)) {
        if (!readerHasMoved()) nativeScrollIntoView.call(this, { behavior: "instant", block: "start" });
        return;
      }
      return nativeScrollIntoView.apply(this, args);
    };
  },
});
