'use client';

import { useEffect, useRef } from 'react';
import { preconnect, preload } from 'react-dom';

// Embed snippet from the Sweatpals dashboard (community events widget). To change the widget's views, filters,
// or colors, regenerate the snippet there and replace this URL.
const SCRIPT_SRC =
  'https://sweatpals.com/static/embed/community/events/script.js?communityUsername=nogirlwalksalone&defaultView=list&viewsJson=%5B%22list%22%5D&filtersJson=%5B%22Location%22%2C%22date-picker%22%2C%22type%22%5D&showDescription=false&directToCheckout=true&enableAutoEmbed=true&primaryColorHex=2b2520&secondaryColorHex=6f6257&backgroundColorHex=F5EFE6&brandColorHex=EE4C9A&cardBackgroundColorHex=fffdf9&fontFamily=SN%20Skandia&cardStyle=modern&displayTimeMode=first&contentVisibilityJson=%7B%22tag%22%3Atrue%2C%22title%22%3Atrue%2C%22subtitle%22%3Atrue%2C%22howItWorks%22%3Atrue%2C%22membershipIntroOffer%22%3Atrue%2C%22membershipPerExperiencePrice%22%3Atrue%2C%22membershipSavingsAmount%22%3Atrue%2C%22membershipDescription%22%3Atrue%2C%22membershipInclusions%22%3Atrue%2C%22startTime%22%3Atrue%2C%22duration%22%3Atrue%2C%22coverImage%22%3Atrue%2C%22address%22%3Atrue%2C%22price%22%3Atrue%2C%22priceWithMembership%22%3Atrue%2C%22tags%22%3Afalse%2C%22shareButton%22%3Atrue%2C%22rsvps%22%3Atrue%2C%22capacity%22%3Atrue%2C%22host%22%3Atrue%2C%22coHost%22%3Afalse%2C%22instructor%22%3Afalse%7D&bookingBehavior=in-widget-checkout&buttonText=RSVP%20To%20Walk&animationsEnabled=true&glassEffectEnabled=false&heightMode=fixed&height=600&spacingsMode=tight&maxWidth=1120&isLightModeEnabled=true&cornerRadius=24&showWidgetTitle=false&brandedHeader=true';

// Our stylesheet for the widget. The widget renders into an open shadow root, where the site's CSS can't reach
// but its custom properties still inherit, so these rules point the widget's own variables at the site tokens
// (--background, --card, --primary, ...) and it follows light and dark mode without reloading. Selectors use the
// `sp-*` class names Sweatpals publishes for its custom-CSS setting; everything is !important because the
// widget sets its colors and height inline from the snippet URL above.
const WIDGET_CSS = `
/* Grow with the list rather than scrolling inside a fixed-height box. */
.sp-events-widget {
  height: auto !important;
  overflow: visible !important;
  --embed-bg: transparent !important;
  --sp-theme-border-ghost: color-mix(in srgb, var(--foreground) 10%, transparent) !important;
  --sp-theme-border-subtle: var(--border) !important;
}
.sp-events-body {
  padding: 0 !important;
  --embed-brand: var(--primary) !important;
  --embed-brand-contrast: var(--primary-foreground) !important;
  --embed-text: var(--foreground) !important;
  --embed-subtext: var(--muted-foreground) !important;
  --embed-font: var(--font-sans) !important;
}
[data-theme] {
  --sp-theme-surface-base: var(--card) !important;
  --sp-theme-fill-secondary: var(--muted) !important;
  --sp-theme-text-on-subtle: var(--foreground) !important;
  --sp-theme-text-on-surface-primary: var(--foreground) !important;
  --sp-theme-text-on-surface-secondary: var(--muted-foreground) !important;
}

/* Show the next four dates only. The weekly walk repeats for months and the widget has no limit setting; it
   loads one more date each time the last one scrolls into view, so hiding the fifth also stops the loading.
   The filters and week strip would point at dates that are hidden, so they go too. */
.sp-events-list > [data-day-key]:nth-child(n + 5),
.sp-events-toolbar,
.sp-events-toolbar + div {
  display: none !important;
}

/* No shrink-and-fade as cards scroll in and out. */
.sp-events-list [data-in-view] {
  margin: 0 !important;
  opacity: 1 !important;
  transform: none !important;
}

.sp-events-list {
  gap: 1.5rem !important;
}
.sp-events-list > [data-day-key] {
  gap: 0.75rem !important;
}
.sp-day-heading {
  font-family: var(--font-mono) !important;
  font-size: 0.8rem !important;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.sp-event-row {
  padding-block: 0 !important;
}
/* The card itself. It has no class of its own on phones, so match the inline background the widget gives it. */
.sp-events-list [data-in-view] [style*='background-color'][style*='border-radius'] {
  border: 1px solid var(--border);
  background-color: var(--card) !important;
}
.sp-event-row > div:nth-child(2) {
  margin: 0 !important;
}
/* Cover photo, not the avatars (which are also role=img). */
.sp-event-row [role='img'][style*='background-image'] {
  width: 9rem !important;
  height: 11rem !important;
}
.sp-event-title {
  font-family: var(--font-heading) !important;
  font-size: clamp(1.3rem, 5.5vw, 1.75rem) !important;
  letter-spacing: 0 !important;
}
.sp-event-time > p:first-child,
.sp-event-price {
  font-family: var(--font-heading) !important;
  font-weight: 400 !important;
}
/* Secondary text the widget colors and sets inline. */
.sp-events-list [style*='font-family'] {
  color: var(--muted-foreground) !important;
  font-family: var(--font-sans) !important;
}
.sp-event-cta {
  font-weight: 600 !important;
}
`;

// Sweatpals events list. The script reads its options from its own URL and mounts the widget right after
// its own <script> element, so the tag is created inside this container rather than with next/script (which
// appends to <body>) or JSX (which would not run it on client-side navigation).
export function SweatpalsEvents({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  preconnect('https://sweatpals.com');
  preload(SCRIPT_SRC, { as: 'script' });

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    container.appendChild(script);

    // The widget mounts its shadow host next to the script once its bundle has loaded; style it then.
    const observer = new MutationObserver(() => {
      const root = container.querySelector('[data-sp-embed-modern]')?.shadowRoot;
      if (!root) return;
      const style = document.createElement('style');
      style.textContent = WIDGET_CSS;
      root.appendChild(style);
      observer.disconnect();
    });
    observer.observe(container, { childList: true });

    return () => {
      observer.disconnect();
      container.replaceChildren();
    };
  }, []);

  return <div ref={ref} className={className} />;
}
