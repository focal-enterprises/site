/**
 * The site's only script (bundled, CSP 'self'). Everything works without it;
 * it adds: Enquire growing into the panel, the enquiry send sequence, the
 * phone bar stepping aside, and the Home card to /steel/ morph. Nothing moves
 * because of scrolling (owner, reply 8). All motion is CSS transitions or view
 * transitions, so it can be interrupted.
 */
import { validate, type FieldError } from "../lib/enquiry";
import { askText, askHrefFor } from "../lib/ask";

/**
 * Device tier (round 4). Everyone gets the light page; capable devices get the
 * rich extras (yard lights, painted marks, animated gauge). A missing signal never
 * means "light" (Safari has no deviceMemory): only a signal of weakness does.
 * Decided once; a later slow connection can downgrade, never upgrade.
 */
type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string; addEventListener?: (t: string, f: () => void) => void } };
function weakDevice(): boolean {
  const n = navigator as Nav;
  const c = n.connection;
  return Boolean(
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
      c?.saveData ||
      (c?.effectiveType && /(^|-)2g$|^3g$/.test(c.effectiveType)) ||
      (n.deviceMemory !== undefined && n.deviceMemory <= 2) ||
      (n.hardwareConcurrency !== undefined && n.hardwareConcurrency <= 2),
  );
}
document.documentElement.dataset.tier = weakDevice() ? "base" : "rich";
document.documentElement.classList.add("js");

/* ---------- The phone bar and the desktop WhatsApp button step aside ----------
   Audit 12 Dec (A3): at 360 px the bar covered the hero's Call link and the
   composer's Send. Neither button moves with scrolling: each fades out (150 ms,
   opacity only; instant with reduced motion, base.css) while the page's own
   contact row, the Home composer, a main button or the footer's contact block is
   on screen, so it never covers them and a screen carries one orange. Open menu
   and a focused text field hide them too (CSS only). */
{
  const html = document.documentElement;
  const floats = document.querySelectorAll<HTMLElement>("[data-step-aside]");
  const targets = [
    ".hx-actions", ".hub-actions", "[data-ask]", "#enquiry", "main .actions", "main .btn-primary",
    "main a[href^='tel:']", ".site-footer .close", ".site-footer address", ".site-header .wide a[href*='wa.me']",
  ].join(", ");
  if (floats.length && "IntersectionObserver" in window) {
    const seen = new Set<Element>();
    let first = true;
    const io = new IntersectionObserver((es) => {
      for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      for (const f of floats) f.toggleAttribute("data-aside", seen.size > 0);
      if (!first) return;
      // The first answer lands without a fade, so nothing plays on load.
      first = false;
      html.dataset.asideReady = "";
      requestAnimationFrame(() => requestAnimationFrame(() => (html.dataset.asideLive = "")));
    });
    for (const el of document.querySelectorAll(targets)) if (!el.closest("[data-step-aside]")) io.observe(el);
    if (!document.querySelector(targets)) html.dataset.asideReady = html.dataset.asideLive = "";
  } else {
    html.dataset.asideReady = "";
  }
}

/* Home's Steel card grows into the steel page's header (A7): the pageswap and
   pagereveal handlers live in Base.astro's <head>, render-blocking, so they are
   registered before the first frame (a module script runs too late for pagereveal). */

(navigator as Nav).connection?.addEventListener?.("change", () => {
  if (weakDevice()) document.documentElement.dataset.tier = "base";
});

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const cssMs = (name: string) =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;

/* ---------- Enquire grows into the panel ---------- */
function setupEnquiryPanel() {
  const panel = document.getElementById("enquiry-panel") as HTMLDialogElement | null;
  if (!panel) return;
  let origin: HTMLElement | null = null;
  const canMorph = () => "startViewTransition" in document && !reduced();

  const title = panel.querySelector<HTMLElement>("#enquiry-panel-title");
  const defaultTitle = title?.textContent ?? "";
  /** data-enquire="quote" opens as "Request a quote"; data-prefill starts "What you need". */
  const prepare = (from: HTMLElement) => {
    const intent = from.dataset.enquire || "enquiry";
    if (title) title.textContent = intent === "quote" ? "Request a quote" : defaultTitle;
    const radio = panel.querySelector<HTMLInputElement>(`[data-intent="${intent}"]`);
    if (radio) radio.checked = true;
    const need = panel.querySelector<HTMLTextAreaElement>("textarea[name='need']");
    if (need && from.dataset.prefill && !need.value) need.value = from.dataset.prefill;
  };
  const open = (from: HTMLElement) => {
    if (panel.open) return;
    prepare(from);
    origin = from;
    if (!canMorph()) return panel.showModal();
    from.style.viewTransitionName = "enquiry";
    const t = document.startViewTransition(() => {
      from.style.viewTransitionName = "";
      panel.style.viewTransitionName = "enquiry";
      panel.showModal();
    });
    t.finished.finally(() => (panel.style.viewTransitionName = "")).catch(() => {});
  };
  const close = () => {
    const back = origin && origin.isConnected && origin.checkVisibility?.() ? origin : null;
    if (!back || !canMorph()) return panel.close();
    panel.style.viewTransitionName = "enquiry";
    const t = document.startViewTransition({
      update: () => {
        panel.style.viewTransitionName = "";
        panel.close();
        back.style.viewTransitionName = "enquiry";
      },
      types: ["collapse"],
    } as unknown as ViewTransitionUpdateCallback);
    t.finished.finally(() => (back.style.viewTransitionName = "")).catch(() => {});
  };

  document.addEventListener("click", (e) => {
    const trigger = (e.target as Element).closest<HTMLElement>("[data-enquire]");
    // Ctrl/Cmd/Shift/middle-click keep their normal meaning (open /#enquiry elsewhere).
    const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e as MouseEvent).button > 0;
    if (trigger && !modified) {
      e.preventDefault();
      document.querySelector<HTMLElement>("#site-menu:popover-open")?.hidePopover();
      open(trigger);
      return;
    }
    if ((e.target as Element).closest("[data-close]")) {
      e.preventDefault();
      close();
    }
  });
  for (const t of document.querySelectorAll("[data-enquire]")) t.setAttribute("aria-haspopup", "dialog");
}

/* ---------- The enquiry form ---------- */
function setupForms() {
  for (const form of document.querySelectorAll<HTMLFormElement>("[data-enquiry-form]")) {
    form.noValidate = true;
    const key = form.querySelector<HTMLInputElement>("[data-idempotency-key]")!;
    key.value = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const status = form.querySelector<HTMLElement>("[data-status]")!;
    const thanks = form.querySelector<HTMLElement>("[data-thanks]")!;
    const failed = form.querySelector<HTMLElement>("[data-failed]")!;
    let busy = false;

    const showErrors = (errors: FieldError[]) => {
      for (const name of ["name", "phone", "need", "email"] as FieldError[]) {
        const input = form.elements.namedItem(name) as HTMLInputElement;
        const msg = document.getElementById(`${input.id}-error`);
        const bad = errors.includes(name);
        input.setAttribute("aria-invalid", String(bad));
        if (bad) {
          input.classList.remove("shake");
          void input.offsetWidth; // restart the shake on a second wrong try
          input.classList.add("shake");
        }
        if (msg) {
          msg.hidden = !bad;
          const describedBy = new Set((input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean));
          bad ? describedBy.add(msg.id) : describedBy.delete(msg.id);
          input.setAttribute("aria-describedby", [...describedBy].join(" "));
        }
      }
      if (errors.length) (form.elements.namedItem(errors[0]) as HTMLElement).focus();
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
      if (data.website) return; // honeypot
      const { errors, enquiry } = validate(data);
      showErrors(errors);
      if (!enquiry) return;
      busy = true;
      failed.hidden = true;
      form.dataset.state = "anticipate";
      await wait(cssMs("--dur-anticipate"));
      form.dataset.state = "sending";
      status.textContent = "Sending your enquiry…";
      let ok = false;
      try {
        const token = await turnstileToken(form);
        if (token) data["cf-turnstile-response"] = token;
        const res = await fetch(form.action, {
          method: "POST",
          headers: { Accept: "application/json", "Idempotency-Key": enquiry.key },
          body: new URLSearchParams(data),
          signal: AbortSignal.timeout(15000), // never stuck on "sending"
        });
        ok = res.ok && (await res.json().catch(() => ({}))).ok === true;
      } catch {
        ok = false;
      } finally {
        resetTurnstile(form);
      }
      if (ok) {
        form.dataset.state = "sent";
        status.textContent = "Enquiry sent";
        await wait(cssMs("--dur-hold"));
        // Keep the footprint: the thank-you replaces the fields at the same height.
        form.style.minHeight = `${form.offsetHeight}px`;
        const panelEl = form.closest("dialog");
        if (panelEl) panelEl.style.minHeight = `${panelEl.offsetHeight}px`;
        form.dataset.state = "done";
        thanks.hidden = false;
        thanks.focus();
      } else {
        form.dataset.state = "";
        status.textContent = "";
        const wa = failed.querySelector<HTMLAnchorElement>("[data-whatsapp-fallback]")!;
        const url = new URL(wa.href);
        url.searchParams.set(
          "text",
          `Hello, I'm enquiring from your ${form.dataset.page} page.\nName: ${enquiry.name}\nPhone: ${enquiry.phone}\nNeed: ${enquiry.need}`,
        );
        wa.href = url.href;
        failed.hidden = false;
        failed.focus();
      }
      busy = false;
    });
  }
}

/* ---------- Search: Pagefind's static index, no server (owner, 2026-12-08) ---------- */
interface Entry {
  t: string;
  d: string;
  u: string;
}
interface PagefindResult {
  data: () => Promise<{ url: string; meta: { title?: string }; excerpt: string }>;
}
interface Pagefind {
  search: (q: string) => Promise<{ results: PagefindResult[] }>;
}
let pagefind: Promise<Pagefind | null> | null = null;
const loadPagefind = () =>
  (pagefind ??= import(/* @vite-ignore */ "/pagefind/pagefind.js" as string)
    .then((m: Pagefind & { options?: (o: object) => Promise<void> }) => m)
    .catch(() => null));
// Postel: "12mm", "12 MM" and "12 mm" all search the same.
export const normQuery = (q: string) => q.toLowerCase().replace(/(\d)\s*mm\b/g, "$1 mm").trim();
// Parsed in an inert document: no scripts run and no images load, whatever the excerpt holds.
const inert = document.implementation.createHTMLDocument("");
const plain = (html: string) => {
  inert.body.innerHTML = html; // Pagefind's own excerpt of our pages, with <mark> tags only
  return inert.body.textContent ?? "";
};
// A product page is /steel/<page>/ or /tools/<page>/: the pages a buyer is looking for.
const isProduct = (u: string) => /^\/(steel|tools)\/[^/]+\/?$/.test(u.replace(/\.html$/, ""));
async function searchEntries(q: string): Promise<Entry[]> {
  const pf = await loadPagefind();
  if (!pf) return [];
  const full = normQuery(q);
  let { results } = await pf.search(full);
  // Customer review: "10 mm HSS drill bit" found nothing because every word must match.
  // Retry without sizes and units, then word by word (longest first), until something matches.
  // Audit 12 Dec: "12 mm plate" matched only guides, never the plate page, so the retry also
  // runs when none of the matches is a product page; its product pages are merged in first.
  const data = new Map<PagefindResult, Promise<{ url: string; meta: { title?: string }; excerpt: string }>>();
  const load = (r: PagefindResult) => (data.has(r) ? data.get(r)! : (data.set(r, r.data()), data.get(r)!));
  const hasProduct = async (rs: PagefindResult[]) => (await Promise.all(rs.slice(0, 7).map(load))).some((r) => isProduct(r.url));
  if (results.length === 0 || !(await hasProduct(results))) {
    const words = full
      .split(/\s+/)
      .filter((w) => !/^\d|^(mm|kg|nos|pcs|no|x|×)$/.test(w) && w.length > 2);
    const tries = [words.join(" "), ...[...words].sort((x, y) => y.length - x.length)];
    for (const t of tries) {
      if (!t || t === full) continue;
      const more = (await pf.search(t)).results;
      if (!more.length) continue;
      if (results.length === 0) {
        results = more;
        break;
      }
      const loaded = await Promise.all(more.slice(0, 7).map(async (r) => [r, await load(r)] as const));
      const product = loaded.filter(([, d]) => isProduct(d.url)).map(([r]) => r);
      if (product.length) {
        results = [...product, ...results.filter((r) => !product.includes(r))];
        break;
      }
    }
  }
  const top = await Promise.all(results.slice(0, 7).map(load));
  return top.map((r) => ({ t: r.meta.title?.replace(/ \| Focal Enterprises$/, "") ?? r.url, d: plain(r.excerpt), u: r.url }));
}

function renderResults(list: HTMLElement, found: Entry[]) {
  list.replaceChildren(
    ...found.map((e) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = e.u;
      const t = document.createElement("span");
      t.className = "r-t";
      t.textContent = e.t;
      const d = document.createElement("span");
      d.className = "r-d";
      d.textContent = e.d;
      a.append(t, d);
      li.append(a);
      return li;
    }),
  );
}

function setupSearch() {
  for (const form of document.querySelectorAll<HTMLFormElement>("[data-search]")) {
    const input = form.querySelector<HTMLInputElement>("input[name='q']")!;
    const box = form.querySelector<HTMLElement>("[data-search-results]")!;
    const list = form.querySelector<HTMLElement>("[data-search-list]")!;
    const ask = form.querySelector<HTMLAnchorElement>("[data-search-ask]")!;
    const askLabel = form.querySelector<HTMLElement>("[data-search-ask-label]")!;
    const enquire = form.querySelector<HTMLElement>("[data-search-enquire]");
    const status = form.querySelector<HTMLElement>("[data-search-status]")!;
    let timer = 0;
    // On /search/ the results stay in the page: never closed by Escape or by leaving the box.
    const onPage = form.hasAttribute("data-search-page");
    const searching = form.querySelector<HTMLElement>("[data-search-searching]");
    const askNumber = ask.dataset.waNumber ?? "";
    let token = 0;
    const run = async () => {
      const q = input.value.trim().slice(0, 120);
      const mine = ++token;
      if (!q) {
        box.hidden = true;
        status.textContent = "";
        return;
      }
      // Doherty: show the box with "Searching…" at once; Pagefind may still be loading.
      if (searching) searching.hidden = false;
      box.hidden = false;
      status.textContent = "Searching…";
      const found = await searchEntries(q);
      if (mine !== token) return; // a newer keystroke is already searching
      if (searching) searching.hidden = true;
      renderResults(list, found);
      const shown = q.length > 50 ? `${q.slice(0, 50)}…` : q;
      askLabel.textContent = `Ask for “${shown}” on WhatsApp`;
      ask.href = askHrefFor(askNumber, { details: q }, "Search");
      enquire?.setAttribute("data-prefill", q);
      status.textContent = found.length ? `${found.length} result${found.length > 1 ? "s" : ""}` : "No match yet: ask us for it";
    };
    input.addEventListener("focus", () => void loadPagefind(), { once: true });
    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = window.setTimeout(run, 80);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !onPage) {
        box.hidden = true;
      }
    });
    form.addEventListener("focusout", (e) => {
      if (!onPage && !form.contains(e.relatedTarget as Node)) box.hidden = true;
    });
    // On the /search/ page the query arrives in the URL.
    const fromUrl = new URLSearchParams(location.search).get("q");
    if (fromUrl && onPage) {
      input.value = fromUrl;
      void run();
    }
  }
}

/**
 * The Home builder (AskBuilder.astro). Builds the WhatsApp message from the
 * item, the typed details, "needed by" and a job named on a tile; shows it
 * word for word on wide screens; opens WhatsApp on send.
 */
function setupAsk() {
  const form = document.querySelector<HTMLFormElement>("[data-ask]");
  if (!form) return;
  const details = form.querySelector<HTMLInputElement>("[data-ask-details]")!;
  const preview = form.querySelector<HTMLOutputElement>("[data-ask-preview]")!;
  const previewWrap = form.querySelector<HTMLElement>("[data-ask-preview-wrap]")!;
  const error = form.querySelector<HTMLElement>("[data-ask-error]")!;
  let job = "";
  let lastChip = "";

  const picked = (name: string) => form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
  const message = () =>
    askText({ item: picked("item")?.value, details: details.value, needBy: picked("needby")?.value, job });
  const update = () => {
    const item = picked("item");
    if (item) details.placeholder = `For example ${item.dataset.hint}`;
    for (const list of form.querySelectorAll<HTMLElement>("[data-ask-sizes]")) {
      list.hidden = list.dataset.askSizes !== item?.dataset.id;
    }
    preview.value = message();
    // The preview waits until there is something to show.
    previewWrap.hidden = !wide.matches || !(item || details.value.trim());
    if (item || details.value.trim()) {
      details.removeAttribute("aria-invalid");
      error.hidden = true;
    }
  };
  // The preview only earns its space on wide, tall screens (it would push the card past the fold).
  const wide = matchMedia("(min-width: 64rem) and (min-height: 60rem)");
  wide.addEventListener("change", () => update());

  // A picked chip can be un-picked: tap it again (or Space on it).
  let wasChecked = false;
  form.addEventListener("pointerdown", (e) => {
    const input = (e.target as Element).closest<HTMLInputElement>(".choice input");
    wasChecked = Boolean(input?.checked);
  });
  form.addEventListener("click", (e) => {
    const input = (e.target as Element).closest<HTMLInputElement>(".choice input");
    if (input && wasChecked && e.detail > 0) {
      input.checked = false;
      wasChecked = false;
      update();
    }
  });
  form.addEventListener("keydown", (e) => {
    const input = (e.target as Element).closest<HTMLInputElement>(".choice input");
    if (input?.checked && e.key === " ") {
      e.preventDefault();
      input.checked = false;
      update();
    }
  });

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("click", (e) => {
    const size = (e.target as Element).closest<HTMLButtonElement>("[data-size]");
    if (!size) return;
    // Never clobber what the buyer typed: replace only an earlier chip's text.
    const typed = details.value.trim();
    details.value = !typed || typed === lastChip ? size.dataset.size! : `${typed}; ${size.dataset.size}`;
    lastChip = details.value;
    for (const s of form.querySelectorAll("[data-size]")) s.setAttribute("aria-pressed", String(s === size));
    // On a phone, focusing raises the keyboard over the Send button.
    if (matchMedia("(pointer: fine)").matches) details.focus({ preventScroll: true });
    update();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!picked("item") && !details.value.trim()) {
      details.setAttribute("aria-invalid", "true");
      error.hidden = false;
      details.focus();
      return;
    }
    const href = `${form.action}?text=${encodeURIComponent(message())}`;
    // A new tab on desktop (WhatsApp Web), the app on phones. With "noopener",
    // window.open always returns null (HTML spec), so null can't mean "blocked":
    // open without it, cut the opener by hand, and fall back only when it fails.
    const win = window.open(href, "_blank");
    if (win) win.opener = null;
    else location.assign(href);
  });

  // Job tiles (Industries) start the message with the job and bring the builder into view.
  document.addEventListener("click", (e) => {
    const tile = (e.target as Element).closest<HTMLAnchorElement>("[data-ask-job]");
    if (!tile || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    job = tile.dataset.askJob!;
    update();
    // Phones keep the builder behind #ask (:target); open it before scrolling to it.
    if (location.hash !== "#ask") location.hash = "ask";
    form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    details.focus({ preventScroll: true });
  });
  update();
}

setupEnquiryPanel();
setupForms();
setupSearch();
setupAsk();

/** "Send to your driver": the phone's own share sheet where there is one, else WhatsApp's contact picker (the link). */
document.addEventListener("click", (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>("[data-share-address]");
  if (!link || !navigator.share) return;
  e.preventDefault();
  const text = new URL(link.href).searchParams.get("text") ?? "";
  // Dismissing the sheet is not an error; anything else falls back to the link.
  navigator.share({ text }).catch((err: Error) => {
    if (err?.name !== "AbortError") location.assign(link.href);
  });
});

/* ---------- Catalogue filter chips (FilterChips.astro) ---------- */
for (const group of document.querySelectorAll<HTMLElement>("[data-filters]")) {
  const list = document.querySelector(group.dataset.filters!);
  if (!list) continue;
  const items = [...list.querySelectorAll<HTMLElement>(":scope > li")];
  const status = group.querySelector<HTMLElement>("[data-filter-status]");
  group.hidden = false;
  group.addEventListener("click", (e) => {
    const chip = (e.target as Element).closest<HTMLButtonElement>("button[data-filter]");
    if (!chip) return;
    const f = chip.dataset.filter!;
    for (const b of group.querySelectorAll("button[data-filter]")) b.setAttribute("aria-pressed", String(b === chip));
    let shown = 0;
    for (const li of items) {
      const on = !f || (li.dataset.tags ?? "").split(" ").includes(f);
      li.hidden = !on;
      if (on) shown++;
    }
    if (status) status.textContent = `${shown} of ${items.length} shown`;
  });
}

// Turnstile: Cloudflare's script (about 250 KB with its challenge frame) loads only when someone is about
// to use an enquiry form: they touch an Enquire button, focus a field in a form, or a form (the contact
// page) scrolls into view. Never on page load. It loads with render=explicit: this code renders each
// widget, keeps its id, waits for its token before a send, and resets it after every send, so a retry
// after a failed send gets a fresh token instead of a spent one (which the Worker would refuse).
interface TurnstileApi {
  render: (el: HTMLElement, o: Record<string, unknown>) => string | undefined;
  getResponse: (id: string) => string | undefined;
  isExpired: (id: string) => boolean;
  reset: (id: string) => void;
}
const turnstileIds = new Map<HTMLElement, string>();
const tokenWaiters = new Map<HTMLElement, ((token: string) => void)[]>();
let turnstileState: "idle" | "loading" | "ready" | "failed" = "idle";
const settle = (el: HTMLElement, token: string) => {
  for (const resolve of tokenWaiters.get(el) ?? []) resolve(token);
  tokenWaiters.delete(el);
};
const settleAll = (token: string) => [...tokenWaiters.keys()].forEach((el) => settle(el, token));
const turnstileApi = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

function renderTurnstile() {
  const api = turnstileApi();
  if (!api) return;
  for (const el of document.querySelectorAll<HTMLElement>(".cf-turnstile")) {
    if (turnstileIds.has(el)) continue;
    const id = api.render(el, {
      sitekey: el.dataset.sitekey,
      action: el.dataset.action,
      size: el.dataset.size,
      theme: el.dataset.theme,
      appearance: el.dataset.appearance,
      callback: (token: string) => settle(el, token),
      "error-callback": () => settle(el, ""),
      "expired-callback": () => api.reset(id!),
    });
    if (id) turnstileIds.set(el, id);
  }
}

function loadTurnstile() {
  if (turnstileState !== "idle" || !document.querySelector(".cf-turnstile")) return;
  turnstileState = "loading";
  // Local builds (tests, the detector) run on 127.0.0.1, which the real widget
  // refuses (error 110200). There, use Cloudflare's published always-pass test
  // key; the real domains always keep the real key from EnquiryForm.astro.
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    document.querySelectorAll<HTMLElement>(".cf-turnstile").forEach((el) => (el.dataset.sitekey = "1x00000000000000000000AA"));
  }
  const s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  s.async = true;
  s.onload = () => {
    turnstileState = "ready";
    renderTurnstile();
  };
  s.onerror = () => {
    // Blocked or offline: send without a token; the Worker refuses it and the form offers WhatsApp.
    turnstileState = "failed";
    settleAll("");
  };
  document.head.append(s);
}

/** The form's Turnstile token, waiting for the widget if it has not finished; "" if there is none. */
function turnstileToken(form: HTMLFormElement, timeout = 12000): Promise<string> {
  const el = form.querySelector<HTMLElement>(".cf-turnstile");
  if (!el || turnstileState === "failed") return Promise.resolve("");
  loadTurnstile();
  const id = turnstileIds.get(el);
  const api = turnstileApi();
  if (id && api) {
    if (api.isExpired(id)) api.reset(id);
    else {
      const token = api.getResponse(id);
      if (token) return Promise.resolve(token);
    }
  }
  return new Promise((resolve) => {
    const timer = setTimeout(() => settle(el, ""), timeout);
    tokenWaiters.set(el, [
      ...(tokenWaiters.get(el) ?? []),
      (token) => {
        clearTimeout(timer);
        resolve(token);
      },
    ]);
  });
}

/** After every send, good or bad: a Turnstile token is single-use. */
function resetTurnstile(form: HTMLFormElement) {
  const el = form.querySelector<HTMLElement>(".cf-turnstile");
  const id = el && turnstileIds.get(el);
  if (id) turnstileApi()?.reset(id);
}

if (document.querySelector(".cf-turnstile")) {
  const forms = document.querySelectorAll<HTMLElement>("form:has(.cf-turnstile)");
  // A form that is hidden (the closed panel) never intersects, so only a form on view counts.
  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            io?.disconnect();
            loadTurnstile();
          }
        })
      : null;
  forms.forEach((f) => io?.observe(f));
  if (!io) loadTurnstile();
  // Earliest signals for the panel: finger or pointer down on an Enquire button, then the click itself.
  for (const type of ["pointerdown", "click", "focusin"]) {
    document.addEventListener(
      type,
      (e) => {
        const t = e.target as Element | null;
        if (t?.closest("[data-enquire]") || (type === "focusin" && t?.closest("form:has(.cf-turnstile)"))) loadTurnstile();
      },
      { capture: true, passive: true },
    );
  }
}
