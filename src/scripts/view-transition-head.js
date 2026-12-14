// Home's Steel card grows into the steel page's header (A7). Inlined, render-blocking,
// in Base.astro's <head>; its SHA-256 is added to the CSP in astro.config.mjs.
(() => {
  const pathOf = (u) => (u ? new URL(u, location.href).pathname : "");
  const clear = () => {
    for (const p of document.querySelectorAll("[data-vt-name], .hub-photo")) p.style.viewTransitionName = "";
  };
  addEventListener("pageswap", (e) => {
    clear();
    if (!e.viewTransition) return;
    const to = pathOf(e.activation?.entry?.url);
    for (const p of document.querySelectorAll(".hub-photo")) p.style.viewTransitionName = "none";
    for (const card of document.querySelectorAll("[data-vt-name]")) {
      const href = card.closest("a")?.href;
      if (href && pathOf(href) === to) card.style.viewTransitionName = card.dataset.vtName;
    }
  });
  addEventListener("pagereveal", (e) => {
    clear();
    const from = window.navigation?.activation?.from?.url;
    if (e.viewTransition && pathOf(from) !== "/") e.viewTransition.skipTransition();
  });
})();
