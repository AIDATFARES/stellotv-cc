/**
 * StelloTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for StelloTV.
 */

export const site = {
  name: 'StelloTV',
  shortName: 'StelloTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Stello TV', 'Stello IPTV', 'StelloTV IPTV', 'Stello TV IPTV', 'stellotv.cc'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.stellotv.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Best IPTV subscription for live sport, films and series in up to 4K.',
  description:
    'StelloTV (also typed Stello TV) is an IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, an EPG guide, 1 to 3 screens and WhatsApp help around the clock.',
  ogImage: '/og/stellotv-share.png',
  themeColor: '#12161d',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello StelloTV, could you tell me more about your IPTV plans?',
  header: 'Hi StelloTV, I have one question before I order.',
  support: 'Hi StelloTV, I need a hand with my setup.',
  help: (topic) => `Hi StelloTV, I read "${topic}" in the support centre but still need help.`,
  installation: (device) => `Hi StelloTV, can you guide me through the setup on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello StelloTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hello StelloTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hi StelloTV, can you check if the channels I follow are in your line-up?',
  category: (name) => `Hi StelloTV, I would like to know more about your ${name} section.`,
  freeTrial: 'Hi StelloTV, I would like to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi StelloTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hi StelloTV, I would like to hear about the reseller program.',
  resellerDemo: 'Hi StelloTV, could I see the reseller panel in action before buying credits?',
  footer: 'Hi StelloTV, I have a question for your team.',
};
