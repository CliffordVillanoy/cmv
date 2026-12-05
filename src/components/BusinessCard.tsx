import { useEffect, useRef, useState } from "react";
import flipIcon from "@/assets/icons/ui/flip.svg?raw";
import linkedinIcon from "@/assets/icons/ui/linkedin.svg?raw";
import portrait from "@/assets/images/portrait.webp";
import { site } from "@/content/site";
import InlineSvg from "./InlineSvg";

type Side = "front" | "back";

// Business mode: one card. Front = hero banner, back = contact page (D-39, DEV-008). Styles: styles/business-card.css.
export default function BusinessCard() {
  const { headline, tagline, portraitAlt } = site.hero;
  const { role, contactLine, linkLabel, badge } = site.business;
  const [side, setSide] = useState<Side>("front");
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const flipped = useRef(false); // no focus move on first render

  const flip = (to: Side) => {
    flipped.current = true;
    setSide(to);
  };

  // Focus follows the flip: the old face turns inert, so move to the new face's control.
  useEffect(() => {
    if (!flipped.current) return;
    (side === "back" ? backButton : frontButton).current?.focus({ preventScroll: true });
  }, [side]);

  useEffect(() => {
    if (side !== "back") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && flip("front");
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [side]);

  return (
    <section aria-label="Business card" className="bc-stage">
      <div className="bc" data-side={side}>
        <div className="bc-inner">
          <div className="bc-face bc-front" inert={side === "back"}>
            <span aria-hidden="true" className="bc-mark">
              CMV
            </span>
            <div className="bc-copy">
              <h1>{headline}</h1>
              <p className="bc-title">{tagline}</p>
            </div>
            <img
              src={portrait}
              alt={portraitAlt}
              width={720}
              height={720}
              className="bc-portrait"
            />
            <InlineSvg svg={flipIcon} className="bc-chip" />
            <button
              ref={frontButton}
              type="button"
              className="bc-hit"
              aria-label="Flip the card to show contact details"
              onClick={() => flip("back")}
            />
          </div>
          {/* The whole back flips on click; keyboard users have the flip button and Esc. */}
          <div
            className="bc-face bc-back"
            inert={side === "front"}
            onClick={(e) => {
              if (!(e.target as Element).closest("a, button")) flip("front");
            }}
          >
            <div className="bc-top">
              <span>CMV</span>
              <span>{role}</span>
            </div>
            <div className="bc-mid">
              <h2>{contactLine}</h2>
              {badge && (
                <span className="bc-badge">
                  <img src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} />
                </span>
              )}
            </div>
            <div className="bc-foot">
              <a
                href={site.contact.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bc-link"
              >
                <InlineSvg svg={linkedinIcon} className="bc-icon" />
                {linkLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <button
                ref={backButton}
                type="button"
                className="bc-flip"
                aria-label="Flip the card back to the front"
                onClick={() => flip("front")}
              >
                <InlineSvg svg={flipIcon} className="bc-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
