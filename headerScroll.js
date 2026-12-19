// Auto-hide fixed navbar logo & badge when scrolling down, reappear at top
(function initHeaderScrollBehavior() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__techboardHeaderScrollInit) return;
  window.__techboardHeaderScrollInit = true;

  let ticking = false;

  function shouldHideHeader() {
    const scrollY =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0;

    // On the home page, keep the floating logo visible during the pinned hero lockup animation,
    // then hide it immediately as the About section starts scrolling in (and for all sections below).
    if (document.body && document.body.classList.contains("home-page")) {
      const aboutSection = document.getElementById("about-section");
      if (aboutSection && aboutSection.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        return true;
      }
      const heroSection = document.getElementById("hero-scroll-section");
      if (heroSection) {
        const container =
          heroSection.parentElement && heroSection.parentElement.classList.contains("pin-spacer")
            ? heroSection.parentElement
            : heroSection;
        const rect = container.getBoundingClientRect();
        return rect.bottom <= window.innerHeight - 10;
      }
    }

    // On all inner pages, hide navbar branding immediately upon scrolling down
    // and smoothly reveal it again when back at the top.
    return scrollY > 40;
  }

  function updateHeaderVisibility() {
    ticking = false;
    const headers = document.querySelectorAll(".site-header");
    if (!headers.length) return;

    const hide = shouldHideHeader();
    headers.forEach((header) => {
      header.classList.toggle("is-scrolled-hidden", hide);
    });
  }

  function onScrollOrResize() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateHeaderVisibility);
    }
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateHeaderVisibility, { once: true });
  } else {
    updateHeaderVisibility();
  }
  window.addEventListener("load", updateHeaderVisibility, { once: true });
})();
