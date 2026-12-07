import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StelloTV: 4K Streams, EPG and 50,000+ Channels Explained';
const description =
  'StelloTV features, the best IPTV subscription up close: 50,000+ channels and 200,000+ VOD in 4K and Full HD, EPG guide, Xtream, M3U or MAG login, 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels and a guide worth reading',
    text: 'Channels are sorted by genre and country, each with its logo and the show on air. Switch between sport, news and entertainment with the remote and keep favourites at the top.',
    points: ['50,000+ live channels', 'What is on now and next, in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/st-abc-morning-show.webp',
    alt: 'StelloTV player listing local network stations by city, with a morning show on air and the guide timeline underneath',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when nothing live appeals',
    text: 'Films and series live in their own sections with posters and ratings. Episodes are sorted by season, and most players pick up at the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and short plots', 'Resume from where you stopped in most apps'],
    image: '/images/player/st-netflix-4k-series.webp',
    alt: 'A StelloTV 4K series category with rows of posters, each showing a year and a rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'Live sport, whichever night it is',
    text: 'Basketball, hockey, baseball, football and motorsport each have their own groups, and many games get a dedicated channel, so the one you want is quick to spot.',
    points: ['Sports networks and one-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/st-nba-summer-league.webp',
    alt: 'StelloTV player with a basketball game on a dedicated channel beside the sports channel list',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything inside a StelloTV subscription"
        lead="A StelloTV subscription bundles live TV, an on-demand library, a TV guide and a choice of login types. This page shows what each part means day to day, so you know what you get before comparing [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every StelloTV plan includes" id="all-features-title">
            Each one is part of every [plan](/pricing/), no matter the length or the number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Pick how you log in" id="login-title">
            We send the login that suits your device. The [login types help article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address with a username and password. It brings in the groups, the EPG and the VOD library in one go, which is why most modern players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own screen"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
