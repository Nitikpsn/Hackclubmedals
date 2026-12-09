import type { Medal } from "./medals";

const mark =
  "M115.103 48.3682C115.103 47.1299 113.989 46.1892 112.769 46.3965L81.6652 51.6777C80.7036 51.8409 80 52.6741 80 53.6494V205.085C80 206.189 80.8954 207.085 82 207.085H113.103C114.208 207.085 115.103 206.189 115.103 205.085V148.397C115.103 131.127 124.261 120.429 131.892 120.429C138.76 120.429 140.744 127.307 140.744 137.699V205.085C140.744 206.189 141.639 207.085 142.744 207.085H174C175.105 207.085 176 206.189 176 205.085V132.656C176 109.12 167.148 93.9892 144.102 93.9892C134.852 93.9892 125.825 96.2163 118.633 101.146C117.205 102.125 115.103 101.161 115.103 99.4284V48.3682Z";

export function medalArt(medal: Medal, id: string): string {
  return `
    <svg
      class="medal-art"
      viewBox="0 0 240 320"
      role="img"
      aria-label="${medal.name} medal"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="metal-${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffeab0" />
          <stop offset="0.32" stop-color="#f5ca4c" />
          <stop offset="0.62" stop-color="#dda71f" />
          <stop offset="1" stop-color="#a87508" />
        </linearGradient>
        <radialGradient id="face-${id}" cx="0.38" cy="0.3" r="0.85">
          <stop offset="0" stop-color="#fff6cf" />
          <stop offset="0.55" stop-color="#f3c64a" />
          <stop offset="1" stop-color="#d29a1c" />
        </radialGradient>
        <radialGradient id="seal-${id}" cx="0.35" cy="0.28" r="0.85">
          <stop offset="0" stop-color="#ff5a70" />
          <stop offset="0.6" stop-color="#ec3750" />
          <stop offset="1" stop-color="#b81c35" />
        </radialGradient>
      </defs>

      <path d="M86 6H154L171 128L122 108L69 128Z" fill="${medal.ribbon}" />
      <path d="M86 6L122 108L69 128Z" fill="#000" opacity="0.16" />
      <path d="M154 6L122 108L171 128Z" fill="#fff" opacity="0.1" />
      <rect x="110" y="2" width="20" height="7" rx="3.5" fill="#17171d" opacity="0.22" />

      <circle cx="120" cy="210" r="77" fill="url(#metal-${id})" />
      <circle cx="120" cy="210" r="77" fill="none" stroke="#7a4e04" stroke-opacity="0.35" stroke-width="2" />
      <circle cx="120" cy="210" r="66" fill="url(#face-${id})" stroke="#8a5a06" stroke-opacity="0.25" stroke-width="1.5" />
      <ellipse cx="95" cy="181" rx="31" ry="17" fill="#fff" opacity="0.34" transform="rotate(-36 95 181)" />
      <circle cx="120" cy="208" r="41" fill="url(#seal-${id})" />
      <circle cx="120" cy="208" r="41" fill="none" stroke="#7a1224" stroke-opacity="0.45" stroke-width="1.5" />
      <g transform="translate(89.3 178.6) scale(0.24)">
        <path d="${mark}" fill="#fff" />
      </g>
      <circle cx="120" cy="210" r="48" fill="none" stroke="#8a5a06" stroke-opacity="0.18" />
    </svg>
  `;
}
