import type { ReactNode } from "react";
import Container from "./Container";

// A page section: standard vertical padding and an optional h2 + small meta line + intro paragraph
// with consistent spacing before the content. A section with a heading opens with the heading rule
// (the brand's line: from the heading's last letter to the container edge, on its x-height, see
// .heading-rule in globals.css); one without a heading opens with a container-width rule line.
export default function Section({
  id,
  heading,
  meta,
  intro,
  rule = true,
  className = "",
  children,
}: {
  id?: string;
  /** Rendered as the section's h2. */
  heading?: ReactNode;
  /** Small graphite line directly under the h2 (e.g. "Midland County, Michigan"). */
  meta?: ReactNode;
  /** Short graphite paragraph under the h2. */
  intro?: ReactNode;
  /** Set false to drop the top rule or heading rule (e.g. directly under a PageIntro). */
  rule?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={heading && headingId ? headingId : undefined}
      className="scroll-mt-6"
    >
      <Container>
        <div className={`py-14 md:py-20 lg:py-24 ${rule && !heading ? "border-t border-rule" : ""} ${className}`}>
          {heading ? (
            <div className={`text-h2 ${rule ? "heading-rule" : ""}`}>
              <h2 id={headingId} className="max-w-heading">
                {heading}
              </h2>
              {rule ? <span aria-hidden="true" className="heading-rule-line" /> : null}
            </div>
          ) : null}
          {meta ? <p className="mt-2 text-small text-graphite">{meta}</p> : null}
          {intro ? <p className="mt-3 max-w-prose text-graphite">{intro}</p> : null}
          {heading && children ? <div className="mt-8 md:mt-10">{children}</div> : children}
        </div>
      </Container>
    </section>
  );
}
