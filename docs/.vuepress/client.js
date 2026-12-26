import { defineClientConfig } from "vuepress/client";

// Two scroll bugs that came with VuePress 2.0.0-rc.32 (2026-12-20): since then
// vue-router's scroll restoration scrolls the page to `location.hash` on every
// route change, and the default theme's sidebar (plugin-active-header-links,
// pinned with the theme) changes that hash while the reader scrolls.
//
// 1. Reading an article: each time the reader scrolls past a heading, the hash
//    becomes that heading and the page snaps back up to it. Upstream fixed this
//    in plugin-active-header-links rc.144 (`withoutScrollRestoration`), which
//    needs vuepress rc.33, while theme rc.140 is pinned to rc.32 (newer themes
//    have the new design). Same fix here: no scrolling while the plugin updates
//    the hash. The plugin marks its update by unsetting `scrollBehavior`.
//    Drop this part when moving to a theme with plugin rc.144 or later.
//
// 2. Opening a link with an anchor: the app only scrolls there once it has
//    loaded, smoothly, even if the reader has scrolled in the meantime; on a
//    slow connection seconds after the page is readable. The inline script in
//    config.js `head` jumps there as soon as the HTML arrives; here, on the
//    first load, the app's scroll is an instant jump too, and none at all once
//    the reader has scrolled, tapped or pressed a key.
export default defineClientConfig({
  enhance({ router }) {
    if (__VUEPRESS_SSR__) return;

    const nativeScrollIntoView = Element.prototype.scrollIntoView;
    const nativeScrollTo = window.scrollTo;

    // 1. Hash updates from the sidebar plugin: no scroll restoration.
    let hashUpdates = 0;
    const replace = router.replace.bind(router);
    router.replace = (to) => {
      if (router.options.scrollBehavior !== undefined) return replace(to);
      hashUpdates++;
      return replace(to).finally(() => setTimeout(() => hashUpdates--));
    };

    // 2. First load with an anchor. __dfReaderMoved is set by the head script.
    // Ends with the reader's first navigation (link, back/forward); the
    // sidebar plugin's hash updates don't count.
    let firstLoad = true;
    router.beforeEach((to, from) => {
      if (from.matched.length > 0 && hashUpdates === 0) firstLoad = false;
    });
    const readerHasMoved = () => window.__dfReaderMoved === true;
    const target = (hash) => {
      if (!hash) return null;
      try {
        return document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return null;
      }
    };
    const jump = (el) => {
      if (el && !readerHasMoved()) nativeScrollIntoView.call(el, { behavior: "instant", block: "start" });
    };

    Element.prototype.scrollIntoView = function (...args) {
      if (hashUpdates > 0) return;
      if (firstLoad && this === target(location.hash)) return jump(this);
      return nativeScrollIntoView.apply(this, args);
    };
    window.scrollTo = function (...args) {
      if (hashUpdates > 0) return;
      return nativeScrollTo.apply(this, args);
    };

    const themeScroll = router.options.scrollBehavior;
    router.options.scrollBehavior = async (to, from, savedPosition) => {
      if (from.matched.length > 0) return themeScroll(to, from, savedPosition);
      jump(target(to.hash));
      return false;
    };
  },
});
