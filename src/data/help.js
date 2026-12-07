/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'StelloTV Help: Order, Login Types & TV Guide',
    metaDescription: 'StelloTV getting started: the best IPTV subscription explained step by step, from ordering and your Xtream or M3U login to the EPG guide and 50,000+ channels.',
    intro: 'Everything for your first day, from picking a plan to watching the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or complete the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'A team member answers in the chat, confirms the price and how to pay, then switches your line on. This website never takes a payment itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you enter on a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads channel groups, the TV guide and the VOD library together. An M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that lists what is on now and next for each channel. StelloTV includes it, and it shows in every app that can read guide data.',
          'It can take a few minutes to fill after your first sign-in. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'StelloTV plays inside third-party player apps. The best one depends on your device, so the team names one that works well on your model right now.',
          'Install it, then open the [guide for your device](/installation/). The player can sit on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a space at the end triggers an error. The first sync downloads the channel list and guide, which can take a minute or two.',
          'Afterwards, star the channels you watch most so they appear at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with the answers ready.',
          'The team sends a trial login in the chat. It is free, and you pick a plan only if you are happy. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'StelloTV Fixes: Buffering, Login and Guide Errors',
    metaDescription: 'StelloTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app, backed by 24/7 WhatsApp support.',
    intro: 'Fast fixes for the problems we hear about most. If none of them work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause large downloads, game updates and other streams in the house.',
          'Also make sure you are within your plan’s screen count, since a phone or second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) covers every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Retype the details by hand. Look for capital letters, the digit 0 versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide shows nothing',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'StelloTV Billing: Renewals, Screens and Refunds',
    metaDescription: 'StelloTV billing help for the best IPTV subscription value: renewals, extra screens and the 5-day refund window. Plans from $35 and no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how it is added to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot solve it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it on: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
