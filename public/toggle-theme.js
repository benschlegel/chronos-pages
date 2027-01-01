// Loaded in <head> and blocking on purpose, so the page never flashes in the wrong theme
(() => {
  // Same as the device, until somebody uses the button
  const defaultTheme = matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
  const colors = { light: "#f6eee1", dark: "#1b202e" };
  const root = document.documentElement;

  let theme = defaultTheme;
  try {
    theme = localStorage.getItem("theme") || defaultTheme;
  } catch {
    // Storage can be blocked by the browser
  }

  function reflect() {
    root.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", colors[theme]);
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
    const button = document.querySelector("#theme-btn");
    button?.setAttribute("aria-label", label);
    button?.setAttribute("title", `${label} (D)`);
  }

  function toggle() {
    theme = theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Only applies to this page then
    }
    reflect();
  }

  /** Keyframes of a circle sector that opens clockwise, starting at the top */
  function getSweep() {
    // Scrollbars and the address bar on phones are part of the animated area, but not of the page.
    // So the center is taken from where the browser has put the hand.
    const hand = getComputedStyle(root, "::view-transition-group(theme-hand)");
    const { e, f } = new DOMMatrix(hand.transform);
    const x = e + parseFloat(hand.width) / 2;
    const y = f + parseFloat(hand.height) / 2;
    const radius = Math.hypot(innerWidth, innerHeight) * 0.75;
    const steps = 32;
    const corners = 12;
    return Array.from({ length: steps + 1 }, (_, step) => {
      const angle = (step / steps) * 2 * Math.PI;
      const points = Array.from({ length: corners + 1 }, (_, i) => {
        const a = (angle * i) / corners;
        return `${x + radius * Math.sin(a)}px ${y - radius * Math.cos(a)}px`;
      });
      return `polygon(${x}px ${y}px, ${points.join(", ")})`;
    });
  }
  function pinHeader() {
    root.style.setProperty("--header-top", `${Math.max(0, scrollY)}px`);
  }

  let latest;
  function toggleWithClock() {
    const isReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || isReduced) {
      toggle();
      return;
    }

    const hand = document.createElement("div");
    hand.className = "theme-hand";
    pinHeader();
    addEventListener("scroll", pinHeader);
    root.dataset.themeSwitch = "";
    const transition = document.startViewTransition(() => {
      document.querySelector(".theme-hand")?.remove();
      toggle();
      document.body.append(hand);
    });
    latest = transition;

    const timing = { duration: 850, easing: "cubic-bezier(0.6, 0, 0.3, 1)" };
    transition.ready.then(
      () => {
        root.animate(
          { clipPath: getSweep() },
          { ...timing, pseudoElement: "::view-transition-new(root)" }
        );
        const pseudoElement = "::view-transition-new(theme-hand)";
        root.animate(
          { rotate: ["0deg", "360deg"] },
          { ...timing, fill: "forwards", pseudoElement }
        );
        root.animate(
          { opacity: [0, 1, 1, 0], offset: [0, 0.12, 0.85, 1] },
          { duration: timing.duration, fill: "forwards", pseudoElement }
        );
      },
      () => {} // Skipped, e.g. because of another click
    );
    transition.finished.finally(() => {
      hand.remove();
      if (latest !== transition) return;
      delete root.dataset.themeSwitch;
      removeEventListener("scroll", pinHeader);
    });
  }

  /** Sizes the logo so that its lines are a whole number of pixels wide, even if the page is zoomed */
  function fitLogo() {
    const ratio = devicePixelRatio || 1;
    const isWide = matchMedia("(min-width: 58.01rem)").matches;
    // On phones, the buttons next to it need about 168px
    const size = isWide ? 2.2 : Math.min(1.5, (innerWidth - 168) / 160);
    const pixels = Math.floor(size * ratio);
    // Size matters more on phones if rounding would make it a lot smaller
    const isTooSmall = !isWide && pixels < size * ratio * 0.85;
    const unit = isTooSmall ? size : pixels / ratio;
    root.style.setProperty("--logo-unit", `${unit}px`);
    // Browsers also round positions to whole css pixels, e.g. 4px are exactly 5 pixels at 125%
    const step = [1, 2, 3, 4].find(px => Number.isInteger(px * ratio));
    root.style.setProperty("--pixel-step", `${step ?? 1 / ratio}px`);
  }

  reflect();
  fitLogo();
  addEventListener("resize", fitLogo);
  // Both hands of the logo are back at the start after 21 seconds
  root.style.setProperty("--clock-delay", `-${Date.now() % 21000}ms`);

  document.addEventListener("DOMContentLoaded", () => {
    reflect();
    document
      .querySelector("#theme-btn")
      ?.addEventListener("click", toggleWithClock);
  });
})();
