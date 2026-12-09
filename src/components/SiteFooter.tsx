import { disclosures } from "../data/content"
import { studio } from "../data/studio"

function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    )
  }
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M6.2 9.4H3.6V20h2.6V9.4zm.2-3a1.55 1.55 0 1 1-3.1 0 1.55 1.55 0 0 1 3.1 0zM20.4 20h-2.6v-5.4c0-1.55-.55-2.4-1.75-2.4-1.05 0-1.65.72-1.92 1.42-.1.24-.08.58-.08.92V20H11.5s.04-9.5 0-10.6h2.55v1.7c.4-.62 1.35-1.9 3.45-1.9 2.45 0 4.3 1.6 4.3 5.05V20z"
        />
      </svg>
    )
  }
  if (label === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="2.5" y="6" width="19" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path fill="currentColor" d="M10.4 9.2v5.6l4.8-2.8-4.8-2.8z" />
      </svg>
    )
  }
  if (label === "X") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M14.7 10.3 21.4 3h-1.6l-5.8 6.4L9.3 3H3.2l7 9.7L3.2 21h1.6l6.2-6.8 4.9 6.8h6.1l-7.3-10.7zm-2.2 2.4-.7-1-5.7-7.7h2.4l4.6 6.2.7 1 6 8.1h-2.4l-4.9-6.6z"
        />
      </svg>
    )
  }
  return null
}

/** One line. The navigation is not repeated here. */
export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="foot">
      <div className="shell">
        {/* The galleries are silent, so the accuracy notes live here. */}
        {disclosures.map((line) => (
          <p className="foot-note" key={line}>
            {line}
          </p>
        ))}
      </div>
      <div className="shell foot-row">
        <span>
          {studio.wordmark} — {year}
        </span>
        {studio.siteUrl && (
          <a className="foot-home" href={studio.siteUrl}>
            {studio.siteUrl.replace(/^https?:\/\//, "")}
          </a>
        )}
        {studio.email && <a href={`mailto:${studio.email}`}>{studio.email}</a>}
        <span className="foot-socials">
          {studio.social.map((item) => (
            <a
              key={item.href}
              className="foot-social"
              href={item.href}
              rel="noreferrer noopener"
              target="_blank"
              aria-label={item.label}
            >
              <SocialIcon label={item.label} />
            </a>
          ))}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
