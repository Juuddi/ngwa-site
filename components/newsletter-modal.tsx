'use client';

import { XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Photo } from '@/components/photo';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { SEND_FAILED, TRAP_FIELD } from '@/lib/inquiry';
import { joinNewsletter } from '@/lib/newsletter-action';

const STORAGE_KEY = 'ngwa-newsletter-seen';
const OPEN_DELAY_MS = 1500;

// "Join our newsletter" pop-up for a visitor's first time on the home page. Once shown it is remembered in
// localStorage and never opens again in that browser. New subscribers go to Mailchimp through a server action.
export function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => {
      setOpen(true);
      localStorage.setItem(STORAGE_KEY, '1');
    }, OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSending(true);
    setFailed(false);
    const field = (name: string) => String(data.get(name) ?? '');
    const ok = await joinNewsletter(field('email'), field('first-name'), field('last-name'), field(TRAP_FIELD)).catch(
      () => false
    );
    setSending(false);
    setJoined(ok);
    setFailed(!ok);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-[2rem] p-3 text-base sm:max-w-3xl md:grid-cols-2"
      >
        <Photo
          src="/photos/volunteer-welcome.jpg"
          alt="A volunteer hugging a walker at the welcome table"
          sizes="(min-width: 768px) 24rem, 100vw"
          position="50% 35%"
          className="h-44 md:h-full md:min-h-[30rem]"
        />
        <div className="flex flex-col justify-center gap-6 px-4 pt-7 pb-5 md:px-9 md:py-12">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-berry dark:text-pink">Stay in step</p>
            <DialogTitle className="text-5xl leading-[0.95] md:text-6xl">
              Join our <em>newsletter</em>
            </DialogTitle>
            <DialogDescription aria-live="polite" className="text-base leading-relaxed">
              {joined
                ? 'Thank you for joining. ✨ We’ll see you in your inbox, and on the trail.'
                : 'Upcoming walks, events, and community news, sent straight to your inbox.'}
            </DialogDescription>
          </div>
          {joined ? (
            <DialogClose render={<Button size="xl" />}>Back to the site</DialogClose>
          ) : (
            <form onSubmit={onSubmit}>
              <FieldGroup className="gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <Field>
                    <FieldLabel htmlFor="newsletter-first-name" className="eyebrow">
                      First name
                    </FieldLabel>
                    <Input
                      id="newsletter-first-name"
                      name="first-name"
                      required
                      maxLength={100}
                      autoComplete="given-name"
                      className="h-12 rounded-full px-5 md:text-base"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="newsletter-last-name" className="eyebrow">
                      Last name
                    </FieldLabel>
                    <Input
                      id="newsletter-last-name"
                      name="last-name"
                      required
                      maxLength={100}
                      autoComplete="family-name"
                      className="h-12 rounded-full px-5 md:text-base"
                    />
                  </Field>
                </div>
                <Field data-invalid={failed || undefined}>
                  <FieldLabel htmlFor="newsletter-email" className="eyebrow">
                    Email
                  </FieldLabel>
                  <Input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={failed || undefined}
                    className="h-12 rounded-full px-5 md:text-base"
                  />
                  {failed && <FieldError>{SEND_FAILED}</FieldError>}
                </Field>
                {/* Bot trap, as in the inquiry forms. */}
                <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <Button type="submit" size="xl" disabled={sending}>
                  {sending ? 'Signing up…' : 'Sign me up'}
                </Button>
                <DialogClose render={<Button variant="link" className="text-muted-foreground" />}>
                  No thanks
                </DialogClose>
              </FieldGroup>
            </form>
          )}
        </div>
        <DialogClose render={<Button variant="outline" size="icon-lg" className="absolute top-5 right-5" />}>
          <XIcon />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
