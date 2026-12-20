(() => {
  const STORE_PREFIX = "practicum-log-photo-v1:";
  const message = document.getElementById("photo-message");
  let messageTimer;
  const slotConfig = {
    cover: { image: "cover-image", frame: null, input: "cover-upload", label: "Cover photo" },
    profile: { image: "profile-image", frame: "portrait-frame", input: "profile-upload", label: "Profile portrait" },
    "moment-1": { image: "moment-image-1", frame: "moment-frame-1", input: "moment-upload-1", label: "Preparation photo" },
    "moment-2": { image: "moment-image-2", frame: "moment-frame-2", input: "moment-upload-2", label: "First-day photo" },
    "moment-3": { image: "moment-image-3", frame: "moment-frame-3", input: "moment-upload-3", label: "Experience photo" }
  };

  function announce(text) {
    if (!message) return;
    message.textContent = text;
    message.classList.add("visible");
    window.clearTimeout(messageTimer);
    messageTimer = window.setTimeout(() => message.classList.remove("visible"), 3800);
  }

  function applyPhoto(slot, dataUrl) {
    const config = slotConfig[slot];
    if (!config) return;
    const image = document.getElementById(config.image);
    if (!image) return;
    image.src = dataUrl || (slot === "cover" ? "/images/workspace.jpg" : "");
    if (config.frame) {
      const frame = document.getElementById(config.frame);
      if (frame) frame.classList.toggle("has-photo", Boolean(dataUrl));
    }
    if (slot.startsWith("moment-")) {
      const button = document.querySelector(`[data-trigger="${config.input}"]`);
      if (button) button.textContent = dataUrl ? "Replace photo" : "Add a photo";
    }
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("This browser could not prepare the image."));
          return;
        }
        context.fillStyle = "#eef6f0";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(objectUrl);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("That image could not be opened. Try a JPG, PNG, or WebP file."));
      };
      image.src = objectUrl;
    });
  }

  /* Header gains a soft backdrop once the page scrolls */
  const headerBar = document.querySelector(".topbar");
  if (headerBar) {
    const syncHeader = () => headerBar.classList.toggle("is-scrolled", window.scrollY > 8);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* Sliding pill indicator — animates on navigation click only */
  const pillNav = document.querySelector(".pill-nav");
  const navIndicator = pillNav?.querySelector(".nav-indicator");
  if (pillNav && navIndicator) {
    const navLinks = Array.from(pillNav.querySelectorAll("a"));
    const activeLink = pillNav.querySelector("a.active") || navLinks[0];
    let currentHot = null;
    const moveIndicator = (link) => {
      const navRect = pillNav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      navIndicator.style.left = `${linkRect.left - navRect.left + pillNav.scrollLeft}px`;
      navIndicator.style.width = `${linkRect.width}px`;
      navIndicator.style.opacity = "1";
    };
    const setHot = (link) => {
      if (currentHot) currentHot.classList.remove("is-hot");
      currentHot = link && link !== activeLink ? link : null;
      if (currentHot) currentHot.classList.add("is-hot");
      moveIndicator(link || activeLink);
    };
    const centerActiveOnMobile = () => {
      if (pillNav.scrollWidth > pillNav.clientWidth + 4) {
        const target = currentHot || activeLink;
        pillNav.scrollLeft = Math.max(0, target.offsetLeft - (pillNav.clientWidth - target.offsetWidth) / 2);
      }
      moveIndicator(target);
    };
    navLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (link === activeLink) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        const isMobile = window.matchMedia("(max-width: 1200px)").matches;
        if (isMobile) {
          window.location.href = link.href;
          return;
        }
        setHot(link);
        const destination = link.href;
        window.setTimeout(() => {
          window.location.href = destination;
        }, 420);
      });
    });
    const initIndicator = () => {
      navIndicator.style.transition = "none";
      moveIndicator(activeLink);
      centerActiveOnMobile();
      window.requestAnimationFrame(() => {
        navIndicator.style.transition = "";
        window.requestAnimationFrame(() => {
          const r = activeLink.getBoundingClientRect();
          navIndicator.style.width = `${r.width}px`;
        });
      });
    };
    initIndicator();
    window.addEventListener("resize", () => {
      moveIndicator(currentHot || activeLink);
      centerActiveOnMobile();
    });
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        moveIndicator(currentHot || activeLink);
        centerActiveOnMobile();
      });
    }
  }

  /* Mobile navigation toggle */
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.getElementById("site-nav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Photo upload controls */
  document.querySelectorAll("[data-trigger]").forEach((button) => {
    button.addEventListener("click", () => document.getElementById(button.dataset.trigger)?.click());
  });

  document.querySelectorAll("input[type=file][data-slot]").forEach((input) => {
    input.addEventListener("change", async () => {
      const file = input.files?.[0];
      const slot = input.dataset.slot;
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        announce("Please choose an image file (JPG, PNG, or WebP).");
        input.value = "";
        return;
      }
      try {
        const dataUrl = await compressImage(file);
        localStorage.setItem(STORE_PREFIX + slot, dataUrl);
        applyPhoto(slot, dataUrl);
        announce(`${slotConfig[slot]?.label || "Photo"} saved in this browser.`);
      } catch (error) {
        const text = error?.name === "QuotaExceededError"
          ? "This browser is out of photo storage. Remove a photo or use a smaller image."
          : (error?.message || "The photo could not be saved.");
        announce(text);
      } finally {
        input.value = "";
      }
    });
  });

  document.querySelectorAll("[data-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      const slot = button.dataset.reset;
      localStorage.removeItem(STORE_PREFIX + slot);
      applyPhoto(slot, "");
      announce(`${slotConfig[slot]?.label || "Photo"} removed.`);
    });
  });

  const resetAll = document.getElementById("reset-all-photos");
  if (resetAll) {
    resetAll.addEventListener("click", () => {
      Object.keys(slotConfig).forEach((slot) => {
        localStorage.removeItem(STORE_PREFIX + slot);
        applyPhoto(slot, "");
      });
      announce("Your uploaded photos have been reset in this browser.");
    });
  }

  Object.entries(slotConfig).forEach(([slot, config]) => {
    if (!document.getElementById(config.image)) return;
    try {
      const saved = localStorage.getItem(STORE_PREFIX + slot);
      if (saved) applyPhoto(slot, saved);
    } catch (_) {
      announce("This browser is blocking local photo storage; uploads may not persist after you leave.");
    }
  });

  /* Gentle scroll reveal for editorial sections. */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      ".section-heading, .timeline-entry, .prep-heading, .prep-copy, .prep-stamp, .profile-card, .profile-details, .project-item, .moment-card, .countdown-copy, .page-hero-copy, .page-hero-card, .week, .cv-block, .check-item, .link-card, .hope-item"
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    targets.forEach((el, index) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
      observer.observe(el);
    });
  }
})();
