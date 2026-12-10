import { ArrowUpRightIcon } from 'lucide-react';
import { InstagramEmbed } from '@/components/instagram-embed';
import { CountUp } from '@/components/count-up';
import type { Showcase, ShowcaseGroup } from '@/components/partner-showcase';
import { PhoneFrame } from '@/components/phone-frame';
import { Photo } from '@/components/photo';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

// The case studies on Brand Partnerships, one accordion row each, grouped by way to partner. Copy is from Maddie's walkthrough of the page.

// The opening of a case study. The accordion row above it already shows the brand and its tag, so a title is only
// given when it says more than the brand's name.
function Intro({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <header className="flex max-w-4xl flex-col gap-3">
      {title && <h3 className="text-4xl leading-[1.02] md:text-5xl">{title}</h3>}
      <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{children}</p>
    </header>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(item => (
        <li key={item}>
          <Badge variant="outline" className="h-auto px-3 py-1.5 text-sm">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-3xl flex-col gap-4 text-lg leading-relaxed text-foreground/80">{children}</div>;
}

// A short silent clip that loops in a photo-sized tile. The poster sits underneath: it shows while the clip loads and
// stands in for it under reduced motion. `name` is shared by /photos/<name>.jpg and /video/<name>.mp4.
function Clip({ name, alt, sizes, className }: { name: string; alt: string; sizes?: string; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <Photo src={`/photos/${name}.jpg`} alt={alt} sizes={sizes} className="absolute inset-0" />
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={`/photos/${name}.jpg`}
        aria-hidden
        className="absolute inset-0 size-full rounded-3xl object-cover motion-reduce:hidden"
      >
        <source src={`/video/${name}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}

const astonPhotos = [
  { n: '12', alt: 'Walkers in Aston Martin caps take a selfie on the pedestrian bridge over Lady Bird Lake' },
  { n: '14', alt: 'A walker holds an Austin Race Week sign on the bridge with the skyline behind' },
  { n: '03', alt: 'Walkers in green Aston Martin gear on the lakeside trail at night' },
  { n: '05', alt: 'A group of walkers smiling on the trail after dark' },
  { n: '08', alt: 'Aston Martin team members chatting with walkers under the string lights' },
  { n: '10', alt: 'A walker smiles in the evening light before the walk' },
  { n: 'gathering', alt: 'Walkers and the Aston Martin team gather on the plaza before the walk sets off' },
  { n: 'group', alt: 'The whole group poses on the lawn at night with the Austin skyline behind' },
];

const aston: Showcase = {
  id: 'aston-martin',
  name: 'Aston Martin Aramco Formula One Team',
  logo: '/logos/aston-martin-wide.png',
  headline: 'A race-week event activation, built together with the F1 team',
  highlights: ['250+ women', 'Co-branded event', 'F1 car on display'],
  photo: { src: '/photos/partner-aston-martin-car.jpg' },
  content: (
    <>
      <Intro title="Aston Martin Aramco Formula One Team">
        Welcoming the team to Austin with a walk designed to celebrate Formula 1 week.
      </Intro>
      <div className="flex items-stretch gap-4">
        <Photo
          src="/photos/partner-aston-martin-car.jpg"
          alt="Walkers gathered around the Aston Martin Aramco Formula One car on display before the walk"
          sizes="(min-width: 1024px) 60rem, 100vw"
          className="aspect-[16/9] flex-1 md:aspect-auto"
        />
        <PhoneFrame
          src="/photos/partner-aston-martin-01.jpg"
          alt="The co-branded walk announcement: Let's Walk, Tuesday Oct 20, Mattina, 6:30pm, Austin Race Week"
          className="hidden [zoom:0.56] md:block"
        />
      </div>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-8">
          <Body>
            <p>
              Ahead of the Austin Grand Prix, the Aston Martin Aramco Formula One™ Team partnered with No Girl Walks
              Alone to connect with the Austin community in a meaningful way and celebrate women during race week.
            </p>
            <p>
              Together, we brought to life a special edition of our signature women&apos;s walk, creating an evening
              centered around community, connection, and accessibility. From co-branded event promotion to coordinating
              local vendors and on-site experiences, we created an authentic opportunity for the team to engage with our
              community.
            </p>
            <p>
              The team brought the world of Formula 1 directly to our walkers, offering an up-close look at one of their
              Formula One cars and opportunities to connect with female drivers. Complete with locally served matcha and
              an incredible community turnout, the evening brought together the worlds of motorsport and women&apos;s
              wellness while amplifying our shared values.
            </p>
          </Body>
          <p className="flex flex-col">
            <span className="font-heading text-5xl text-berry dark:text-pink">250+</span>
            <span className="text-muted-foreground">women walked with us</span>
          </p>
          <Tags
            items={['Custom standalone event', 'Co-branded experience', 'Vendor management', 'On-site car display']}
          />
          <Carousel opts={{ loop: true }} aria-label="Photos from the race-week walk">
            <CarouselContent>
              {astonPhotos.map(photo => (
                <CarouselItem key={photo.n}>
                  <Photo
                    src={`/photos/partner-aston-martin-${photo.n}.jpg`}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 40rem, 100vw"
                    className="aspect-[4/3]"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-3 bg-background/90" />
            <CarouselNext className="right-3 bg-background/90" />
          </Carousel>
          <a
            href="https://www.astonmartinf1.com/en-GB/news/feature/i-am-austin-for-the-new-generation-of-fans"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-1 font-semibold underline decoration-2 underline-offset-4"
          >
            Read the Aston Martin F1 race-week feature
            <ArrowUpRightIcon className="size-4" />
          </a>
        </div>
        <InstagramEmbed url="https://www.instagram.com/p/DevcviSBArL/" className="lg:sticky lg:top-28 lg:self-start" />
      </div>
    </>
  ),
};

const pepsi: Showcase = {
  id: 'pepsi',
  name: 'Pepsi',
  logo: '/logos/pepsi.png',
  headline: 'Pepsi Prebiotic Cola in hundreds of hands',
  highlights: ['On-site sampling', '12K+ story views', 'Content for their channels'],
  photo: { src: '/photos/partner-pepsi-cooler.jpg', position: 'center 80%' },
  content: (
    <>
      <Intro>Introducing Pepsi Prebiotic Cola to hundreds of women, then carrying it online.</Intro>
      <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
        <Photo
          src="/photos/partner-pepsi-walker.jpg"
          alt="A smiling walker holds up a Pepsi can on the downtown trail"
          sizes="(min-width: 768px) 30vw, 50vw"
          className="aspect-[3/4] md:aspect-auto"
        />
        <PhoneFrame
          src="/photos/partner-pepsi-story.jpg"
          alt="Our Instagram story: NGWA x Pepsi, Wed June 10, join the fun, with a can of Pepsi Prebiotic Cola"
          className="hidden [zoom:0.48] md:block lg:[zoom:0.56]"
        />
        <div className="relative">
          <Photo
            src="/photos/partner-pepsi-cooler.jpg"
            alt="A cooler of iced Pepsi Prebiotic Cola cans with an NGWA cap"
            sizes="(min-width: 768px) 30vw, 50vw"
            className="aspect-[3/4] size-full md:aspect-auto"
          />
          <ViewsBadge views={12369} />
        </div>
      </div>
      <Body>
        <p>
          Pepsi joined our June walk to introduce Pepsi Prebiotic Cola. We promoted the walk ahead of time, handed the
          new product out on-site and created original content featuring it, delivered to Pepsi for their own channels.
          After every partnership, we share the numbers behind the content we create.
        </p>
      </Body>
      <Tags
        items={['On-site sampling', 'Pre-walk promotion', 'Instagram Stories', 'Original content for Pepsi’s channels']}
      />
    </>
  ),
};

// The view count from the content report, drawn as a ring like the Instagram insights screen.
function ViewsBadge({ views }: { views: number }) {
  return (
    <div className="absolute -right-2 -bottom-4 flex size-28 flex-col items-center justify-center rounded-full bg-white text-charcoal shadow-[0_18px_40px_-18px_rgb(43_37_32/0.7)] ring-[6px] ring-pink ring-inset md:-right-5 md:size-36">
      <span className="text-xs text-charcoal/60">Views</span>
      <span className="font-heading text-xl md:text-2xl">
        <CountUp value={views} />
      </span>
    </div>
  );
}

const chewy: Showcase = {
  id: 'chewy',
  name: 'Chewy Vet Care',
  logo: '/logos/chewy-vet-care.png',
  headline: 'A multi-month partnership supporting a new Austin clinic opening',
  highlights: ['Walk after walk', 'Tabling + swag bags', 'Social promotion'],
  photo: { src: '/photos/partner-chewy-pup-cup.jpg', position: 'center 60%' },
  content: (
    <>
      <Intro title="Amplifying a new clinic’s reach.">
        When Chewy Vet Care opened a new clinic in Austin, they partnered with us over several months to meet the
        community in person, again and again.
      </Intro>
      <Body>
        <p>
          Each time, their team showed up to our walks with on-site tabling and brand ambassadors handing out swag bags,
          and we amplified every appearance across our social channels before and after. Showing up consistently built
          real familiarity with women who live right in the neighborhood.
        </p>
      </Body>
      <Tags
        items={['Multi-month partnership', 'On-site tabling + brand ambassadors', 'Swag bags', 'Social promotion']}
      />
      <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        <InstagramEmbed url="https://www.instagram.com/p/DUjBUzOgXyJ/" />
        <InstagramEmbed url="https://www.instagram.com/p/DX7oB2wB7FX/" />
        <InstagramEmbed url="https://www.instagram.com/reel/DGMGianBaAK/" />
      </div>
    </>
  ),
};

const k18: Showcase = {
  id: 'k18',
  name: 'K18',
  logo: '/logos/k18.png',
  headline: 'K18’s new dry shampoo, clipped onto hundreds of bags',
  highlights: ['Product launch', 'Handed out on-site', 'Social posts'],
  photo: { src: '/photos/partner-k18-keychain.jpg', position: 'center 72%' },
  content: (
    <>
      <Intro>K18 launched AirWash, their new dry shampoo, with hundreds of women on the move.</Intro>
      <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-[1fr_1fr_auto]">
        <Photo
          src="/photos/partner-k18-clip.jpg"
          alt="A K18 AirWash bottle clipped to a walker's bag on the trail"
          sizes="(min-width: 768px) 30vw, 50vw"
          position="center 60%"
          className="aspect-[3/4] md:aspect-auto"
        />
        <Clip
          name="partner-k18-keychain"
          alt="A walker holds up her K18 AirWash keychain before the walk"
          sizes="(min-width: 768px) 30vw, 50vw"
          className="aspect-[3/4] md:aspect-auto"
        />
        <PhoneFrame
          src="/photos/partner-k18-tiktok.jpg"
          alt="Our TikTok of a walker laughing as she shows off her AirWash"
          className="hidden [zoom:0.48] md:block lg:[zoom:0.56]"
        />
      </div>
      <Body>
        <p>
          K18 joined a walk to launch AirWash, their new dry shampoo. We handed it out on-site to hundreds of women, who
          clipped it straight onto their bags, and shared the launch across our social channels.
        </p>
      </Body>
      <Tags items={['Product launch', 'On-site handout', 'Social media posts']} />
    </>
  ),
};

const graceStella: Showcase = {
  id: 'grace-stella',
  name: 'Grace & Stella',
  logo: '/logos/grace-stella.png',
  headline: '“Make Mornings Brighter”: a Saturday walk co-created for their launch',
  highlights: ['Eye patch launch', 'Branded totes', 'Morning drinks'],
  photo: { src: '/photos/partner-grace-stella-patches.jpg', position: 'center 60%' },
  content: (
    <>
      <Intro>
        Their new eye patches were all about bright mornings, so together we created a special Saturday morning walk to
        launch them.
      </Intro>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:grid-rows-2">
        <Photo
          src="/photos/partner-grace-stella-crowd.jpg"
          alt="A crowd of walkers with orange Grace & Stella totes gathers outside Mattina"
          sizes="(min-width: 768px) 33vw, 100vw"
          className="col-span-2 aspect-[4/3] md:col-span-1 md:row-span-2 md:aspect-auto"
        />
        <Photo
          src="/photos/partner-grace-stella-patches.jpg"
          alt="Two walkers pose wearing Grace & Stella eye patches"
          sizes="(min-width: 768px) 33vw, 50vw"
          className="aspect-square md:aspect-[4/3]"
        />
        <Clip
          name="partner-grace-stella-drinks"
          alt="A tray of iced morning drinks with Grace & Stella eye patches and claw clips"
          sizes="(min-width: 768px) 33vw, 50vw"
          className="aspect-square md:aspect-[4/3]"
        />
        <Photo
          src="/photos/ways-custom.jpg"
          alt="Walkers head off carrying orange Make Mornings Brighter totes"
          sizes="(min-width: 768px) 33vw, 50vw"
          position="center 40%"
          className="aspect-square md:aspect-[4/3]"
        />
        <Clip
          name="partner-grace-stella-table"
          alt="Walkers pick up orange totes at the Grace & Stella table"
          sizes="(min-width: 768px) 33vw, 50vw"
          className="aspect-square md:aspect-[4/3]"
        />
      </div>
      <Body>
        <p>
          Grace &amp; Stella asked us to host a special Saturday morning walk designed around their brand. Walkers
          picked up <strong className="text-foreground">&ldquo;Make Mornings Brighter&rdquo;</strong> totes, tried the
          eye patches, grabbed morning drinks and walked together, a fully branded experience from start to finish.
        </p>
      </Body>
      <Tags items={['Dedicated Saturday walk', 'Branded totes + product', 'Fully branded experience']} />
    </>
  ),
};

// Most custom first, matching the "Ways to partner" options above.
export const partnershipGroups: readonly ShowcaseGroup[] = [
  { title: 'Custom Event & Activation', level: 4, items: [aston] },
  { title: 'Brand-Hosted Walk', level: 3, items: [graceStella] },
  { title: 'Brand Presence at a Weekly Walk', level: 2, items: [chewy] },
  { title: 'Product Sampling', level: 1, items: [pepsi, k18] },
];
