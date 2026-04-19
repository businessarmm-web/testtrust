(function () {
  const header = document.querySelector(".site-header");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const dropdown = document.querySelector(".has-dropdown");
  const dropdownTrigger = document.querySelector(".dropdown-trigger");
  const year = document.querySelector("[data-year]");
  const bottomBar = createBottomQuoteBar();

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  function updateHeader() {
    const hasScrolled = window.scrollY > 80;
    if (header) {
      header.classList.toggle("is-compact", hasScrolled);
    }
    if (bottomBar) {
      bottomBar.classList.toggle("is-visible", hasScrolled);
    }
  }

  function createBottomQuoteBar() {
    if (document.querySelector(".bottom-quote-bar")) {
      return document.querySelector(".bottom-quote-bar");
    }

    const bar = document.createElement("div");
    bar.className = "bottom-quote-bar";
    bar.setAttribute("aria-label", "Quick contact options");
    bar.innerHTML = `
      <div class="bottom-quote-inner">
        <a class="bottom-phone" href="tel:+10000000000">(XXX) XXX-XXXX</a>
        <button class="bottom-quote-btn" type="button" data-open-quote>Get Risk-Free Quote</button>
      </div>`;
    document.body.appendChild(bar);
    return bar;
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (mobileToggle && header) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (dropdownTrigger && dropdown) {
    dropdownTrigger.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 980px)").matches) {
        event.preventDefault();
        const isOpen = dropdown.classList.toggle("is-open");
        dropdownTrigger.setAttribute("aria-expanded", String(isOpen));
      }
    });
  }
})();
