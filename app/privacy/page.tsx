import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { navEntry, navMetadata } from '@/lib/nav';
import { siteEmail, siteName } from '@/lib/site';

const page = navEntry('/privacy');

export const metadata: Metadata = navMetadata(page);

// Update this whenever the policy text changes.
const lastUpdated = 'December 26, 2026';

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-3xl leading-tight md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function PolicyList({ children }: { children: React.ReactNode }) {
  return <ul className="flex list-disc flex-col gap-3 pl-6 marker:text-pink">{children}</ul>;
}

function PolicyLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="underline decoration-pink decoration-2 underline-offset-4 hover:text-berry dark:hover:text-pink"
    >
      {children}
    </a>
  );
}

const emailLink = <PolicyLink href={`mailto:${siteEmail}`}>{siteEmail}</PolicyLink>;

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow={`Last updated ${lastUpdated}`} title={page.title}>
        <p className="max-w-xl text-lg text-cream/80">{page.description}</p>
      </PageHero>
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-5 py-20 text-lg leading-relaxed md:py-28">
        <PolicySection title="The short version">
          <PolicyList>
            <li>We collect what you choose to give us, plus basic information about how the site is used.</li>
            <li>We do not sell or rent your personal information, and we do not trade donor lists.</li>
            <li>Donations are processed by Stripe. We never see or store your full card number.</li>
            <li>We use Google Analytics and Google Ads, which set cookies. You can opt out of both.</li>
          </PolicyList>
          <p>
            {siteName} (“we”, “us”) is a 501(c)(3) nonprofit based in Austin, Texas. This policy covers this website,
            our donations, and the information we receive when you sign up to walk, volunteer or partner with us.
          </p>
        </PolicySection>

        <PolicySection title="Information you give us">
          <PolicyList>
            <li>
              <strong>Inquiries.</strong> Our partnership forms ask for your name, email, business or brand, and details
              of your idea. Our local guide form asks for a favorite place and, if you like, your first name.
            </li>
            <li>
              <strong>Donations.</strong> When you give online, Stripe collects your payment details, name and email. We
              receive your name, contact details, and the amount and date of your gift, but not your full card number.
              If you give by check or another way, we keep the information that comes with your gift.
            </li>
            <li>
              <strong>Walk RSVPs.</strong> RSVPs are handled by SweatPals, which shares sign-up information with us so
              we can plan for the group.
            </li>
            <li>
              <strong>Volunteer and interest forms.</strong> These are Google Forms, and we receive the answers you
              submit.
            </li>
            <li>
              <strong>Newsletter.</strong> If you sign up, we collect your name and email address. Mailchimp sends our
              emails and tells us which ones are opened and which links are clicked. Every email has an unsubscribe
              link.
            </li>
            <li>
              <strong>Messages.</strong> If you email us or message us on social media, we receive what you send.
            </li>
          </PolicyList>
        </PolicySection>

        <PolicySection title="Information collected automatically">
          <p>
            When you visit, our hosting provider and the tools below receive standard technical information: your IP
            address, browser and device type, approximate location, the pages you view, the links you click, and the
            site that sent you here. Some of this is collected with cookies, which are small files stored in your
            browser. We also save your light or dark theme choice in your browser.
          </p>
        </PolicySection>

        <PolicySection title="Analytics and advertising">
          <p>
            <strong>Google Analytics</strong> uses cookies to help us understand how people find and use the site.
            Google explains{' '}
            <PolicyLink href="https://policies.google.com/technologies/partner-sites">
              how it uses information from sites that use its services
            </PolicyLink>
            .
          </p>
          <p>
            <strong>Google Ads</strong> helps us reach more women and learn whether our ads work. Third-party vendors,
            including Google, may show our ads on sites across the internet. They use cookies and device identifiers to
            measure those ads and to show ads based on your past visits to this site.
          </p>
          <p>
            Our Google tags may also detect contact details you type into a form on this site, such as an email address
            or phone number, and send them to Google in a scrambled (hashed) form to help match ad results.
          </p>
          <p>To opt out, you can:</p>
          <PolicyList>
            <li>
              Turn off personalized ads in{' '}
              <PolicyLink href="https://adssettings.google.com/">Google’s Ads Settings</PolicyLink>.
            </li>
            <li>
              Install the{' '}
              <PolicyLink href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out add-on</PolicyLink>.
            </li>
            <li>
              Opt out of other ad companies through the{' '}
              <PolicyLink href="https://optout.networkadvertising.org/">Network Advertising Initiative</PolicyLink>.
            </li>
            <li>Block or delete cookies in your browser settings. The site will still work.</li>
          </PolicyList>
          <p>The site does not currently respond to “Do Not Track” browser signals.</p>
        </PolicySection>

        <PolicySection title="How we use information">
          <PolicyList>
            <li>To run our walks and events, and to reply to you.</li>
            <li>To process donations, send receipts, thank donors, and keep the records the law requires.</li>
            <li>To send updates about our community and ways to get involved. You can opt out at any time.</li>
            <li>To understand and improve the site and our outreach.</li>
            <li>To keep the site, our community and our walkers safe, and to meet our legal obligations.</li>
          </PolicyList>
        </PolicySection>

        <PolicySection title="Who we share it with">
          <p>
            We do not sell or rent your personal information, and we do not share donor information with other
            organizations for their own marketing or fundraising. We share information only:
          </p>
          <PolicyList>
            <li>
              With the services that help us operate: <PolicyLink href="https://stripe.com/privacy">Stripe</PolicyLink>{' '}
              (donations), <PolicyLink href="https://www.sweatpals.com/">SweatPals</PolicyLink> (RSVPs),{' '}
              <PolicyLink href="https://policies.google.com/privacy">Google</PolicyLink> (email, forms, analytics and
              ads), <PolicyLink href="https://resend.com/legal/privacy-policy">Resend</PolicyLink> (delivering form
              messages), <PolicyLink href="https://www.intuit.com/privacy/statement/">Mailchimp</PolicyLink>{' '}
              (newsletter) and <PolicyLink href="https://vercel.com/legal/privacy-policy">Vercel</PolicyLink> (website
              hosting).
            </li>
            <li>When the law requires it, or to protect someone’s safety or rights.</li>
            <li>When you ask us to or give us permission.</li>
          </PolicyList>
        </PolicySection>

        <PolicySection title="Embedded content and links">
          <p>
            Some pages include a SweatPals calendar, a Google map or Instagram posts. Those companies can receive
            information about your visit, and may set cookies, as if you had gone to their site. We also link to other
            websites. Their own privacy policies apply, not this one.
          </p>
        </PolicySection>

        <PolicySection title="Photos at our walks">
          <p>
            We take photos and videos at walks and events and may share them on this site, on social media and in our
            materials. If you would rather not be photographed, tell a walk leader. If you would like a photo of you
            taken down, email us and we will remove it from the places we control.
          </p>
        </PolicySection>

        <PolicySection title="How we keep and protect information">
          <p>
            We keep personal information for as long as we need it for the purposes above, including the donation
            records we must keep for tax and accounting. The site uses encrypted connections, and we limit access to the
            people who need it. No system is perfectly secure, so we cannot guarantee absolute security.
          </p>
        </PolicySection>

        <PolicySection title="Your choices">
          <p>
            You can ask us to show you, correct or delete the personal information we hold about you, or to stop sending
            you updates. Email {emailLink} and we will help. We may need to confirm who you are first, and we may have
            to keep some records, such as donation receipts, by law.
          </p>
        </PolicySection>

        <PolicySection title="Children">
          <p>
            Our walks are organized for adults, and this site is not directed to children under 13. We do not knowingly
            collect their personal information. If you believe a child has given us information, email us and we will
            delete it.
          </p>
        </PolicySection>

        <PolicySection title="Changes to this policy">
          <p>
            If we change this policy, we will post the new version here and update the date at the top. If a change is
            significant, we will make that clear on the site.
          </p>
        </PolicySection>

        <PolicySection title="Contact us">
          <p>Questions about this policy or your information? Email {emailLink}.</p>
        </PolicySection>
      </article>
    </>
  );
}
