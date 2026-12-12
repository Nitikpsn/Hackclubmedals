import { medalArt } from "./medal-art";
import {
  categoryLabels,
  medals,
  rarities,
  rarityCount,
  rarityLabels,
  rarityNotes,
  type Medal,
} from "./medals";

const featured = medals.filter((medal) => medal.featured);

function setHtml(selector: string, html: string) {
  const element = document.querySelector<HTMLElement>(selector);

  if (element) {
    element.innerHTML = html;
  }
}

function setText(selector: string, text: string) {
  const element = document.querySelector<HTMLElement>(selector);

  if (element) {
    element.textContent = text;
  }
}

function heroPhoto(medal: Medal) {
  return `
    <figure class="hero-photo">
      <div class="hero-photo-art tint-${medal.category}">
        ${medalArt(medal, `hero-${medal.slug}`)}
      </div>
      <figcaption>
        <span>No. ${medal.number}</span>
        <strong>${medal.name}</strong>
      </figcaption>
    </figure>
  `;
}

function medalCard(medal: Medal) {
  return `
    <article class="medal-card">
      <div class="medal-card-art tint-${medal.category}">
        ${medalArt(medal, `card-${medal.slug}`)}
      </div>
      <div class="medal-card-body">
        <div class="chips">
          <span class="chip chip-rarity rarity-${medal.rarity}">
            <span class="chip-dot" aria-hidden="true"></span>
            ${rarityLabels[medal.rarity]}
          </span>
          <span class="chip">${categoryLabels[medal.category]}</span>
        </div>
        <h3>${medal.name}</h3>
        <p class="medal-card-tagline">${medal.tagline}</p>
        <div class="medal-card-meta">
          <span>No. ${medal.number}</span>
          <span>${medal.awarded.slice(0, 4)}</span>
        </div>
      </div>
    </article>
  `;
}

setText("#hero-count", String(medals.length));
setText("#tier-count", String(rarities.length));

setHtml(
  "#hero-collage-left",
  featured
    .slice(0, 3)
    .map(heroPhoto)
    .join(""),
);

setHtml(
  "#hero-collage-right",
  featured
    .slice(3, 6)
    .map(heroPhoto)
    .join(""),
);

setHtml("#shelf-grid", featured.map(medalCard).join(""));

setHtml(
  "#rarity-grid",
  rarities
    .map(
      (rarity) => `
        <article class="rarity-card rarity-${rarity}">
          <div class="rarity-card-top">
            <h3>${rarityLabels[rarity]}</h3>
            <span class="rarity-swatch" aria-hidden="true"></span>
          </div>
          <small>${rarityCount(rarity)} in the cabinet</small>
          <p>${rarityNotes[rarity]}</p>
        </article>
      `,
    )
    .join(""),
);

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function animateCount(element: HTMLElement, target: number) {
  if (reduceMotion) {
    element.textContent = String(target);
    return;
  }

  const duration = 1100;
  const start = performance.now();

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);

    element.textContent = String(Math.round(target * eased));

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

const heroCount = document.querySelector<HTMLElement>("#hero-count");

if (heroCount && !reduceMotion) {
  const total = Number(heroCount.textContent ?? "0");

  heroCount.textContent = "0";
  animateCount(heroCount, total);
}

const tickerTrack = document.querySelector<HTMLElement>("#ticker-track");

if (tickerTrack) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  });

  const items = [...medals]
    .sort((a, b) => b.awarded.localeCompare(a.awarded))
    .map((medal) => {
      const date = formatter.format(new Date(`${medal.awarded}T00:00:00`));

      return `
        <span class="ticker-item">
          <span class="ticker-num">No. ${medal.number}</span>
          ${medal.name}
          <span class="ticker-date">${date}</span>
        </span>
      `;
    })
    .join("");

  const group = `<div class="ticker-group">${items}</div>`;
  const loopGroup = `<div class="ticker-group" aria-hidden="true">${items}</div>`;
  tickerTrack.innerHTML = group + loopGroup;
}

const hero = document.querySelector<HTMLElement>(".hero");

if (hero && !reduceMotion) {
  let frame = 0;
  let targetX = 0;
  let targetY = 0;

  const applyParallax = () => {
    frame = 0;
    hero.style.setProperty("--px", targetX.toFixed(3));
    hero.style.setProperty("--py", targetY.toFixed(3));
    hero.style.setProperty("--gx", `${(50 + targetX * 22).toFixed(2)}%`);
    hero.style.setProperty("--gy", `${(34 + targetY * 18).toFixed(2)}%`);
  };

  const queueParallax = () => {
    if (!frame) {
      frame = requestAnimationFrame(applyParallax);
    }
  };

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") {
      return;
    }

    const rect = hero.getBoundingClientRect();

    targetX = (event.clientX - rect.left) / rect.width - 0.5;
    targetY = (event.clientY - rect.top) / rect.height - 0.5;
    queueParallax();
  });

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    queueParallax();
  });
}

document.querySelectorAll<HTMLElement>(".medal-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") {
      return;
    }

    const rect = card.getBoundingClientRect();

    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
});

const progressBar = document.querySelector<HTMLElement>(
  ".scroll-progress span",
);

if (progressBar) {
  const root = document.documentElement;
  let max = 0;
  let frame = 0;

  const measure = () => {
    max = root.scrollHeight - window.innerHeight;
  };

  const applyProgress = () => {
    frame = 0;
    const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;

    progressBar.style.transform = `scaleX(${value})`;
  };

  const queueProgress = () => {
    if (!frame) {
      frame = requestAnimationFrame(applyProgress);
    }
  };

  measure();
  applyProgress();
  window.addEventListener("scroll", queueProgress, { passive: true });
  window.addEventListener("resize", () => {
    measure();
    queueProgress();
  });
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      measure();
      queueProgress();
    }).observe(document.body);
  }
}

const navLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>(".nav-link"),
);
const navSections = ["shelf", "how", "rarity", "about"]
  .map((id) => document.getElementById(id))
  .filter((section): section is HTMLElement => section !== null);

if (
  navLinks.length > 0 &&
  navSections.length > 0 &&
  "IntersectionObserver" in window
) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        navLinks.forEach((link) => {
          const isActive =
            link.getAttribute("href") === `#${entry.target.id}`;

          link.classList.toggle("is-active", isActive);

          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );

  navSections.forEach((section) => navObserver.observe(section));
}

const mobileNav = document.querySelector<HTMLDetailsElement>(".mobile-nav");

if (mobileNav) {
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.open = false;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav.open) {
      mobileNav.open = false;
      mobileNav.querySelector("summary")?.focus();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (
      mobileNav.open &&
      event.target instanceof Node &&
      !mobileNav.contains(event.target)
    ) {
      mobileNav.open = false;
    }
  });
}

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll<HTMLElement>(
    ".section-head, .step, .medal-card, .rarity-card, .maker-card, .cta-inner",
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        const element = entry.target as HTMLElement;
        const delay = Number(element.dataset.revealDelay ?? "0");

        element.style.opacity = "";
        element.animate(
          [
            { opacity: 0, translate: "0 26px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 720,
            delay,
            easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
            fill: "backwards",
          },
        );

        revealObserver.unobserve(element);
      }
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  revealTargets.forEach((element) => {
    const parent = element.parentElement;
    const position = parent
      ? Array.from(parent.children).indexOf(element)
      : 0;

    element.style.opacity = "0";
    element.dataset.revealDelay = String(
      Math.max(0, Math.min(position, 6)) * 70,
    );
    revealObserver.observe(element);
  });
}

if ("IntersectionObserver" in window) {
  const idleObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("is-idle", !entry.isIntersecting);
      }
    },
    { rootMargin: "120px 0px" },
  );

  document
    .querySelectorAll<HTMLElement>(".hero, .ticker")
    .forEach((element) => idleObserver.observe(element));
}

