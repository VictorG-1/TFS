/**
 * Team FullStack - Simplified Main JS
 * Modern, lightweight JavaScript
 */

(function () {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector("body");
    const selectHeader = document.querySelector("#header");
    if (
      !selectHeader.classList.contains("scroll-up-sticky") &&
      !selectHeader.classList.contains("sticky-top") &&
      !selectHeader.classList.contains("fixed-top")
    )
      return;
    window.scrollY > 100
      ? selectBody.classList.add("scrolled")
      : selectBody.classList.remove("scrolled");
  }

  document.addEventListener("scroll", toggleScrolled);
  window.addEventListener("load", toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");
  const navmenu = document.querySelector("#navmenu ul");

  function mobileNavToogle() {
    if (navmenu) {
      navmenu.classList.toggle("active");
    }
    if (mobileNavToggleBtn) {
    mobileNavToggleBtn.classList.toggle("bi-list");
    mobileNavToggleBtn.classList.toggle("bi-x");
  }
  }
  
  if (mobileNavToggleBtn) {
  mobileNavToggleBtn.addEventListener("click", mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  if (navmenu) {
    document.querySelectorAll("#navmenu a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navmenu.classList.contains("active")) {
        mobileNavToogle();
      }
    });
    });
  }

  /**
   * Scroll to top button
   */
  const scrollTop = document.querySelector("#scroll-top");
    if (scrollTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        scrollTop.classList.add("show");
      } else {
        scrollTop.classList.remove("show");
    }
    });

  scrollTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
        behavior: "smooth"
    });
  });
  }

  /**
   * Hide preloader
   */
  function hidePreloader() {
    const preloader = document.querySelector("#preloader");
    if (preloader) {
      preloader.style.opacity = "0";
      preloader.style.transition = "opacity 0.3s ease";
      setTimeout(() => {
        preloader.style.display = "none";
      }, 300);
    }
  }

  // Hide preloader on load
  if (document.readyState === 'complete') {
    hidePreloader();
      } else {
    window.addEventListener("load", hidePreloader);
  }

  // Fallback: Hide preloader after max 2 seconds
  setTimeout(hidePreloader, 2000);

  /**
   * Smooth scroll for anchor links
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#!') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
      });
  });

})();
