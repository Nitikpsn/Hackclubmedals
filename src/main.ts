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

setText("#medal-count", String(medals.length));
setText("#rarity-total", String(rarities.length));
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
