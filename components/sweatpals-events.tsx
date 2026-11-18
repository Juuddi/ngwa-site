'use client';

import { useEffect, useRef } from 'react';
import { preconnect, preload } from 'react-dom';

// Embed snippet from the Sweatpals dashboard (community events widget). To change the widget's views, filters,
// or colors, regenerate the snippet there and replace this URL.
const SCRIPT_SRC =
  'https://sweatpals.com/static/embed/community/events/script.js?communityUsername=nogirlwalksalone&defaultView=list&viewsJson=%5B%22list%22%5D&filtersJson=%5B%22Location%22%2C%22date-picker%22%2C%22type%22%5D&showDescription=false&directToCheckout=true&enableAutoEmbed=true&primaryColorHex=2b2520&secondaryColorHex=6f6257&backgroundColorHex=F5EFE6&brandColorHex=EE4C9A&cardBackgroundColorHex=fffdf9&fontFamily=SN%20Skandia&cardStyle=modern&displayTimeMode=first&contentVisibilityJson=%7B%22tag%22%3Atrue%2C%22title%22%3Atrue%2C%22subtitle%22%3Atrue%2C%22howItWorks%22%3Atrue%2C%22membershipIntroOffer%22%3Atrue%2C%22membershipPerExperiencePrice%22%3Atrue%2C%22membershipSavingsAmount%22%3Atrue%2C%22membershipDescription%22%3Atrue%2C%22membershipInclusions%22%3Atrue%2C%22startTime%22%3Atrue%2C%22duration%22%3Atrue%2C%22coverImage%22%3Atrue%2C%22address%22%3Atrue%2C%22price%22%3Atrue%2C%22priceWithMembership%22%3Atrue%2C%22tags%22%3Afalse%2C%22shareButton%22%3Atrue%2C%22rsvps%22%3Atrue%2C%22capacity%22%3Atrue%2C%22host%22%3Atrue%2C%22coHost%22%3Afalse%2C%22instructor%22%3Afalse%7D&bookingBehavior=in-widget-checkout&buttonText=RSVP%20To%20Walk&animationsEnabled=true&glassEffectEnabled=false&heightMode=fixed&height=600&spacingsMode=tight&maxWidth=1120&isLightModeEnabled=true&cornerRadius=24&showWidgetTitle=false&brandedHeader=true';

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
    return () => container.replaceChildren();
  }, []);

  return <div ref={ref} className={className} />;
}
