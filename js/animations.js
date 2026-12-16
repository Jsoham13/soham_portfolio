/**
 * Subtle Motion & Scroll Observers
 * Typing role effect, IntersectionObserver scroll reveals, scroll-progress bar,
 * active section highlighting, and gentle pointer hover tilt on project cards.
 */

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initTypingRole(roles) {
  const target = document.getElementById("typingRoleText");
  if (!target || !Array.isArray(roles) || roles.length === 0) return;

  if (prefersReducedMotion()) {
    target.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;

  target.textContent = roles[0];

  function tick() {
    const current = roles[roleIdx];
    if (isDeleting) {
      charIdx -= 1;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        window.setTimeout(tick, 320);
        return;
      }
      window.setTimeout(tick, 28);
    } else {
      charIdx += 1;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        window.setTimeout(tick, 2100);
        return;
      }
      window.setTimeout(tick, 48);
    }
  }

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2400);
}

function initScrollReveals() {
  const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (nodes.length === 0) return;

  if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  nodes.forEach((node) => observer.observe(node));
}

function initScrollProgressAndHeader() {
  const bar = document.getElementById("scrollProgressBar");
  const header = document.getElementById("siteHeader");
  if (!bar && !header) return;

  let scheduled = false;

  function update() {
    scheduled = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

    if (bar) {
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 16);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  update();
}

function initActiveNavHighlighting() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  if (navLinks.length === 0 || typeof IntersectionObserver === "undefined") return;

  const sectionIds = Array.from(
    new Set(
      navLinks
        .map((link) => link.getAttribute("href"))
        .filter((href) => href && href.startsWith("#"))
        .map((href) => href.slice(1))
    )
  );

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", matches);
      if (matches) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: "-28% 0px -56% 0px", threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach((section) => observer.observe(section));
}

export function attachProjectCardTilt(container) {
  if (
    !container ||
    prefersReducedMotion() ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    return;
  }

  const cards = container.querySelectorAll(".project-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 4).toFixed(2);
      const rotateY = (x * 4).toFixed(2);
      card.style.transform = `translateY(-4px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

export function initAnimations(typingRoles) {
  document.documentElement.classList.add("js-ready");
  initTypingRole(typingRoles);
  initScrollReveals();
  initScrollProgressAndHeader();
  initActiveNavHighlighting();
}
