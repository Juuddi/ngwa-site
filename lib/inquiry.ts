import { siteEmail } from '@/lib/site';

export type InquiryRow = readonly [label: string, value: string];

// The single hand-off point for every inquiry form. There is no mail backend yet, so this opens a pre-filled
// email to NGWA in the visitor's mail app. When a backend is chosen, replace the body with a call to a server
// action that sends the notification (and the confirmation email to the submitter); the forms won't change.
export function sendInquiry(subject: string, rows: readonly InquiryRow[]) {
  const body = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  window.location.href = `mailto:${siteEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? '';
