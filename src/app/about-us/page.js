import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StelloTV About Us: The Team Behind Stello TV';
const description =
  'StelloTV, also typed Stello TV or Stello IPTV: who runs the best IPTV subscription and how it works: 50,000+ channels, 200,000+ VOD, 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you decide with the facts in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'StelloTV runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) covers a single device, so you only read the steps that apply.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Who we are"
        title="About StelloTV"
        lead="StelloTV (sometimes written Stello TV or Stello IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and films whenever they like, with no cable contract, no dish and no technical know-how required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-family-sofa.webp" alt="A father and two sons on a sofa in a cosy living room, the kind of evening StelloTV IPTV is made for" width={2600} height={1733} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What StelloTV does</h2>
            <p>
              We send live channels and an on-demand library through your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already own</Link>, type the login we send and the full line-up appears, sorted by genre and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Few homes watch on a single screen any more. The match is on in the lounge, someone follows a series on a tablet and the news runs on a phone. StelloTV is built around that: <Link href="/pricing/">plans you can understand at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="StelloTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four principles behind StelloTV" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            StelloTV is aimed at viewers in the USA, Canada and Europe. The line-up has national and local channels from those regions plus packages from the rest of the world. Hunting for something particular? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Tools for resellers</h2>
          <p>
            Independent sellers can offer StelloTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs they price themselves.
          </p>
          <h2>Rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions for the StelloTV team?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
