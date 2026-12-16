/**
 * Portfolio Main Entrypoint
 * Renders all page sections from js/data.js and wires interactive UI behaviors.
 */

import { PORTFOLIO_DATA } from "./data.js";
import { initTheme } from "./theme.js";
import { initAnimations, attachProjectCardTilt } from "./animations.js";
import { initChatbot } from "./chatbot.js";

const ICONS = {
  code: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  server: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
  layout: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
  database: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
  wrench: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"></path><path d="M5 17l.9 2.1L8 20l-2.1.9L5 23l-.9-2.1L2 20l2.1-.9L5 17z"></path></svg>`,
  github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"></path></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  graduation: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-5"></path></svg>`,
  external: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
};

function createIconNode(iconKey) {
  const wrapper = document.createElement("span");
  wrapper.innerHTML = ICONS[iconKey] || ICONS.code;
  return wrapper.firstElementChild;
}

function createSocialPill(label, href, iconKey) {
  const link = document.createElement("a");
  link.className = "social-pill";
  link.href = href;
  if (!href.startsWith("mailto:")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  link.appendChild(createIconNode(iconKey));
  const text = document.createElement("span");
  text.textContent = label;
  link.appendChild(text);
  return link;
}

function renderHero() {
  const { profile, heroStats } = PORTFOLIO_DATA;

  const badge = document.getElementById("heroBadge");
  if (badge) badge.textContent = profile.badgeText;

  const pitch = document.getElementById("heroPitch");
  if (pitch) pitch.textContent = profile.heroPitch;

  const resumeBtn = document.getElementById("heroResumeBtn");
  if (resumeBtn && profile.resumeUrl) {
    resumeBtn.href = profile.resumeUrl;
  }

  const socials = document.getElementById("heroSocials");
  if (socials) {
    socials.textContent = "";
    socials.appendChild(createSocialPill("GitHub", profile.github, "github"));
    socials.appendChild(createSocialPill("LinkedIn", profile.linkedin, "linkedin"));
    socials.appendChild(createSocialPill("Email", `mailto:${profile.email}`, "mail"));
  }

  const statsEl = document.getElementById("heroStats");
  if (statsEl) {
    statsEl.textContent = "";
    heroStats.forEach((item) => {
      const box = document.createElement("div");
      const dt = document.createElement("dt");
      dt.className = "hero-stat__value";
      dt.textContent = item.value;
      const dd = document.createElement("dd");
      dd.className = "hero-stat__label";
      dd.textContent = item.label;
      box.append(dt, dd);
      statsEl.appendChild(box);
    });
  }

  const frame = document.getElementById("heroPortraitFrame");
  if (frame) {
    frame.textContent = "";
    if (profile.photo) {
      const img = document.createElement("img");
      img.className = "portrait-card__img";
      img.src = profile.photo;
      img.alt = profile.name;
      img.width = 200;
      img.height = 200;
      img.loading = "eager";
      frame.appendChild(img);
    } else {
      const mono = document.createElement("span");
      mono.className = "portrait-card__monogram";
      mono.setAttribute("aria-label", `${profile.name} initials placeholder`);
      mono.textContent = profile.initials;
      frame.appendChild(mono);
    }
  }

  const meta = document.getElementById("heroPortraitMeta");
  if (meta) {
    meta.textContent = "";
    const nameEl = document.createElement("p");
    nameEl.className = "portrait-card__name";
    nameEl.textContent = profile.name;

    const roleEl = document.createElement("p");
    roleEl.className = "portrait-card__role";
    roleEl.textContent = profile.location;

    meta.append(nameEl, roleEl);
    if (!profile.photo) {
      const note = document.createElement("span");
      note.className = "portrait-card__note";
      note.textContent = "Profile photo slot (TODO)";
      meta.appendChild(note);
    }
  }
}

function renderAbout() {
  const { about } = PORTFOLIO_DATA;
  const eyebrow = document.getElementById("aboutEyebrow");
  const heading = document.getElementById("aboutHeading");
  const copy = document.getElementById("aboutCopy");
  const facts = document.getElementById("quickFacts");

  if (eyebrow) eyebrow.textContent = about.eyebrow;
  if (heading) heading.textContent = about.title;

  if (copy) {
    copy.textContent = "";
    const textWrap = document.createElement("div");
    textWrap.className = "about-copy__paragraphs";
    about.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      textWrap.appendChild(p);
    });
    copy.appendChild(textWrap);

    if (Array.isArray(about.highlights) && about.highlights.length > 0) {
      const tags = document.createElement("ul");
      tags.className = "chip-list about-tags";
      about.highlights.forEach((label) => {
        const li = document.createElement("li");
        li.className = "chip";
        li.textContent = label;
        tags.appendChild(li);
      });
      copy.appendChild(tags);
    }
  }

  if (facts) {
    facts.textContent = "";
    about.quickFacts.forEach((fact) => {
      const card = document.createElement("div");
      card.className = "quick-fact card--interactive";

      const iconWrap = document.createElement("span");
      iconWrap.className = "quick-fact__icon";
      iconWrap.appendChild(createIconNode(fact.icon || "sparkles"));

      const textWrap = document.createElement("div");
      textWrap.className = "quick-fact__body";

      const dt = document.createElement("dt");
      dt.className = "quick-fact__label";
      dt.textContent = fact.label;
      const dd = document.createElement("dd");
      dd.className = "quick-fact__value";
      dd.textContent = fact.value;

      textWrap.append(dt, dd);
      card.append(iconWrap, textWrap);
      facts.appendChild(card);
    });
  }
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.textContent = "";

  PORTFOLIO_DATA.skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "card card--interactive skill-card";

    const head = document.createElement("div");
    head.className = "skill-card__head";

    const iconBox = document.createElement("div");
    iconBox.className = "skill-card__icon";
    iconBox.appendChild(createIconNode(group.icon));

    const title = document.createElement("h3");
    title.className = "skill-card__title";
    title.textContent = group.category;

    head.append(iconBox, title);

    const list = document.createElement("ul");
    list.className = "chip-list";
    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "chip";
      li.textContent = item;
      list.appendChild(li);
    });

    card.append(head, list);
    grid.appendChild(card);
  });
}

function renderProjects(activeFilter = "All") {
  const filtersEl = document.getElementById("projectFilters");
  const gridEl = document.getElementById("projectsGrid");
  if (!filtersEl || !gridEl) return;

  filtersEl.textContent = "";
  PORTFOLIO_DATA.projectFilters.forEach((filterName) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn${filterName === activeFilter ? " is-active" : ""}`;
    btn.textContent = filterName;
    btn.setAttribute("aria-pressed", String(filterName === activeFilter));
    btn.addEventListener("click", () => {
      renderProjects(filterName);
    });
    filtersEl.appendChild(btn);
  });

  const filtered =
    activeFilter === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.tags.includes(activeFilter));

  gridEl.textContent = "";
  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card card--interactive project-card";

    const media = document.createElement("div");
    media.className = "project-card__media";

    if (project.image) {
      const img = document.createElement("img");
      img.className = "project-card__img";
      img.src = project.image;
      img.alt = `${project.title} project preview`;
      img.loading = "lazy";
      img.width = 640;
      img.height = 360;
      media.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "project-card__placeholder";

      const tagBadge = document.createElement("span");
      tagBadge.className = "project-card__badge";
      tagBadge.textContent = project.tags.join(" · ");

      const namePreview = document.createElement("p");
      namePreview.className = "project-card__placeholder-title";
      namePreview.textContent = project.title;

      placeholder.append(tagBadge, namePreview);
      media.appendChild(placeholder);
    }

    const body = document.createElement("div");
    body.className = "project-card__body";

    const header = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "project-card__title";
    title.textContent = project.title;

    const subtitle = document.createElement("p");
    subtitle.className = "project-card__subtitle";
    subtitle.textContent = project.subtitle;
    header.append(title, subtitle);

    const chips = document.createElement("ul");
    chips.className = "chip-list";
    project.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.className = "chip";
      li.textContent = tech;
      chips.appendChild(li);
    });

    const bullets = document.createElement("ul");
    bullets.className = "project-card__bullets";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      bullets.appendChild(li);
    });

    const actions = document.createElement("div");
    actions.className = "project-card__actions";

    const githubBtn = document.createElement("a");
    githubBtn.className = "btn btn--secondary btn--sm";
    githubBtn.href = project.githubUrl;
    githubBtn.target = "_blank";
    githubBtn.rel = "noopener noreferrer";
    githubBtn.appendChild(createIconNode("github"));
    const githubLabel = document.createElement("span");
    githubLabel.textContent = "GitHub";
    githubBtn.appendChild(githubLabel);
    actions.appendChild(githubBtn);

    if (project.liveUrl && project.liveUrl.trim()) {
      const liveBtn = document.createElement("a");
      liveBtn.className = "btn btn--primary btn--sm";
      liveBtn.href = project.liveUrl.trim();
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      liveBtn.appendChild(createIconNode("external"));
      const liveLabel = document.createElement("span");
      liveLabel.textContent = "Live Demo";
      liveBtn.appendChild(liveLabel);
      actions.appendChild(liveBtn);
    }

    body.append(header, chips, bullets, actions);
    card.append(media, body);
    gridEl.appendChild(card);
  });

  attachProjectCardTilt(gridEl);
}

function renderCertifications() {
  const list = document.getElementById("certificationsTimeline");
  if (!list) return;
  list.textContent = "";

  PORTFOLIO_DATA.certifications.forEach((item) => {
    const li = document.createElement("li");
    li.className = "timeline-item";

    const dot = document.createElement("span");
    dot.className = "timeline-item__dot";
    dot.setAttribute("aria-hidden", "true");

    const card = document.createElement("div");
    card.className = "card card--interactive";

    const top = document.createElement("div");
    top.className = "timeline-item__top";

    const title = document.createElement("h3");
    title.className = "timeline-item__title";
    title.textContent = item.title;

    const period = document.createElement("span");
    period.className = "timeline-item__period";
    period.textContent = item.period;

    top.append(title, period);

    const org = document.createElement("p");
    org.className = "timeline-item__org";
    org.textContent = `${item.issuer} · ${item.badge}`;

    const desc = document.createElement("p");
    desc.className = "timeline-item__desc";
    desc.textContent = item.description;

    card.append(top, org, desc);
    li.append(dot, card);
    list.appendChild(li);
  });
}

function renderLeadership() {
  const grid = document.getElementById("leadershipGrid");
  if (!grid) return;
  grid.textContent = "";

  PORTFOLIO_DATA.leadership.forEach((item) => {
    const card = document.createElement("article");
    card.className = `card card--interactive leadership-card${
      item.image ? " leadership-card--with-media" : ""
    }`;

    if (item.image) {
      const img = document.createElement("img");
      img.className = "leadership-card__photo";
      img.src = item.image;
      img.alt = item.imageAlt || `${item.role} - ${item.organization}`;
      img.loading = "lazy";
      img.width = 112;
      img.height = 112;
      card.appendChild(img);
    }

    const content = document.createElement("div");
    content.className = "leadership-card__content";

    const top = document.createElement("div");
    top.className = "leadership-card__top";

    const role = document.createElement("h3");
    role.className = "leadership-card__role";
    role.textContent = item.role;

    const period = document.createElement("span");
    period.className = "timeline-item__period";
    period.textContent = item.period;

    top.append(role, period);

    const org = document.createElement("p");
    org.className = "leadership-card__org";
    org.textContent = item.organization;

    const desc = document.createElement("p");
    desc.className = "leadership-card__desc";
    desc.textContent = item.description;

    content.append(top, org, desc);
    card.appendChild(content);
    grid.appendChild(card);
  });
}

function renderEducation() {
  const list = document.getElementById("educationTimeline");
  if (!list) return;
  list.textContent = "";

  PORTFOLIO_DATA.education.forEach((edu) => {
    const li = document.createElement("li");
    li.className = "timeline-item";

    const dot = document.createElement("span");
    dot.className = "timeline-item__dot";
    dot.setAttribute("aria-hidden", "true");

    const card = document.createElement("article");
    card.className = "card card--interactive edu-card";

    const head = document.createElement("div");
    head.className = "edu-card__head";

    const headLeft = document.createElement("div");
    headLeft.className = "edu-card__identity";

    const iconBox = document.createElement("span");
    iconBox.className = "edu-card__icon";
    iconBox.appendChild(createIconNode("graduation"));

    const titleGroup = document.createElement("div");
    const degree = document.createElement("h3");
    degree.className = "timeline-item__title";
    degree.textContent = edu.degree;

    const inst = document.createElement("p");
    inst.className = "edu-card__inst";
    inst.textContent = edu.institution;

    const location = document.createElement("p");
    location.className = "edu-card__location";
    location.textContent = edu.location;

    titleGroup.append(degree, inst, location);
    headLeft.append(iconBox, titleGroup);

    const period = document.createElement("span");
    period.className = "timeline-item__period";
    period.textContent = edu.period;

    head.append(headLeft, period);

    const footer = document.createElement("div");
    footer.className = "edu-card__footer";

    const scoreBadge = document.createElement("div");
    scoreBadge.className = "edu-card__score";
    const scoreValue = document.createElement("strong");
    scoreValue.textContent = `CGPI ${edu.scoreValue}`;
    const scoreLabel = document.createElement("span");
    scoreLabel.textContent = edu.scoreLabel === "CGPI" ? "Cumulative Grade" : edu.scoreLabel.replace(/^CGPI\s*/i, "");
    scoreBadge.append(scoreValue, scoreLabel);

    const metaChips = document.createElement("div");
    metaChips.className = "edu-card__chips";

    const levelChip = document.createElement("span");
    levelChip.className = "chip chip--soft";
    levelChip.textContent = edu.shortDegree;

    const statusChip = document.createElement("span");
    statusChip.className = "chip";
    statusChip.textContent = edu.status;

    metaChips.append(levelChip, statusChip);
    footer.append(scoreBadge, metaChips);

    card.append(head, footer);
    li.append(dot, card);
    list.appendChild(li);
  });
}

function renderContactAndFooter() {
  const { contact, profile } = PORTFOLIO_DATA;

  const eyebrow = document.getElementById("contactEyebrow");
  const heading = document.getElementById("contactHeading");
  const subtitle = document.getElementById("contactSubtitle");
  const linksEl = document.getElementById("contactLinks");

  if (eyebrow) eyebrow.textContent = contact.eyebrow;
  if (heading) heading.textContent = contact.title;
  if (subtitle) subtitle.textContent = contact.subtitle;

  if (linksEl) {
    linksEl.textContent = "";
    const items = [
      {
        label: "Email",
        value: profile.email,
        href: `mailto:${profile.email}`,
        icon: "mail",
      },
      {
        label: "Phone",
        value: profile.phone,
        href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
        icon: "phone",
      },
      {
        label: "LinkedIn",
        value: profile.linkedinLabel,
        href: profile.linkedin,
        icon: "linkedin",
      },
      {
        label: "GitHub",
        value: profile.githubLabel,
        href: profile.github,
        icon: "github",
      },
      {
        label: "Location",
        value: profile.location,
        href: null,
        icon: "pin",
      },
    ];

    items.forEach((item) => {
      const card = document.createElement(item.href ? "a" : "div");
      card.className = "card card--interactive contact-link-card";
      if (item.href) {
        card.href = item.href;
        if (!item.href.startsWith("mailto:") && !item.href.startsWith("tel:")) {
          card.target = "_blank";
          card.rel = "noopener noreferrer";
        }
      }

      const iconWrap = document.createElement("span");
      iconWrap.className = "contact-link-card__icon";
      iconWrap.appendChild(createIconNode(item.icon));

      const textWrap = document.createElement("span");
      const labelEl = document.createElement("span");
      labelEl.className = "contact-link-card__label";
      labelEl.textContent = item.label;

      const valueEl = document.createElement("span");
      valueEl.className = "contact-link-card__value";
      valueEl.textContent = item.value;

      textWrap.append(labelEl, valueEl);
      card.append(iconWrap, textWrap);
      linksEl.appendChild(card);
    });
  }

  const footerMeta = document.getElementById("footerMeta");
  if (footerMeta) {
    footerMeta.textContent = `${profile.location} · ${profile.tagline}`;
  }

  const footerSocials = document.getElementById("footerSocials");
  if (footerSocials) {
    footerSocials.textContent = "";
    footerSocials.appendChild(createSocialPill("GitHub", profile.github, "github"));
    footerSocials.appendChild(createSocialPill("LinkedIn", profile.linkedin, "linkedin"));
    footerSocials.appendChild(createSocialPill("Email", `mailto:${profile.email}`, "mail"));
  }
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggleBtn || !drawer) return;

  function setOpen(isOpen) {
    drawer.hidden = !isOpen;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  toggleBtn.addEventListener("click", () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const messageInput = document.getElementById("contactMessage");
  const nameError = document.getElementById("contactNameError");
  const emailError = document.getElementById("contactEmailError");
  const messageError = document.getElementById("contactMessageError");
  const statusEl = document.getElementById("contactFormStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function showStatus(text, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = `form-status${isError ? " is-error" : ""}`;
    statusEl.hidden = false;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (statusEl) statusEl.hidden = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let valid = true;

    if (name.length < 2) {
      setFieldError(nameInput, nameError, "Please enter your name (at least 2 characters).");
      valid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (message.length < 10) {
      setFieldError(
        messageInput,
        messageError,
        "Please enter a message of at least 10 characters."
      );
      valid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    if (!valid) return;

    const endpoint = (PORTFOLIO_DATA.contact.formspreeEndpoint || "").trim();

    if (endpoint) {
      submitBtn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });

        if (!res.ok) {
          showStatus(
            `Unable to submit via form service. Please email ${PORTFOLIO_DATA.profile.email} directly.`,
            true
          );
          return;
        }

        form.reset();
        showStatus("Thank you! Your message has been sent.");
      } catch {
        showStatus(
          `Network error while sending. Please email ${PORTFOLIO_DATA.profile.email} directly.`,
          true
        );
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`;

    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.click();

    showStatus(
      `Your email client has been opened with your message to ${PORTFOLIO_DATA.profile.email}.`
    );
  });
}

function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
}

function bootstrap() {
  initTheme();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects("All");
  renderCertifications();
  renderLeadership();
  renderEducation();
  renderContactAndFooter();
  initMobileMenu();
  initContactForm();
  initBackToTop();
  initAnimations(PORTFOLIO_DATA.profile.typingRoles);
  initChatbot(PORTFOLIO_DATA.chatbot);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
