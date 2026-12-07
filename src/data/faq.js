export const faqCategories = [
  {
    id: 'basics',
    title: 'Getting to know StelloTV',
    items: [
      { q: 'What exactly is StelloTV?', a: 'StelloTV is a subscription that delivers television through the internet. There is no dish and no cable box: a player app on your Smart TV, stick, phone or computer opens 50,000+ live channels and 200,000+ VOD movies and series with one login. Every device has its own [install guide](/installation/).' },
      { q: 'Is it written StelloTV, Stello TV or Stello IPTV?', a: 'The brand is spelled StelloTV, but plenty of people search for Stello TV, Stello IPTV or StelloTV IPTV. All of those lead to this one website.' },
      { q: 'What does every plan include?', a: 'The same full package on every plan: 50,000+ live channels, 200,000+ VOD titles, 4K and Full HD streams and an EPG guide. Plans only differ in length and in the number of screens that can play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a dish, antenna or set-top box?', a: 'No. You need an internet line, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Fill in the [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and connection before paying.' },
      { q: 'Where is StelloTV meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and the channel list is collected from around the world. Living somewhere else? [Ask the team](/contact/) first and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'What plan lengths exist?', a: 'Three: 3, 6 and 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the total and the monthly cost of every option.' },
      { q: 'What is a screen?', a: 'One device playing at a given moment. You can install the app on as many devices as you want, and your plan sets how many may stream at the same time.' },
      { q: 'Is a 2-screen plan better value than two separate plans?', a: 'Yes. A 2-screen plan is 10% cheaper than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Write to us](/contact/) with your current plan and the team explains how to add a screen or extend.' },
      { q: 'Does my plan renew automatically?', a: 'No. We do not store card details on this site, so nothing is charged on its own. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can run StelloTV?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. When you order, the team recommends an app that currently runs well on your model. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you respect the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'No. Install a player, type the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can guide you live.' },
      { q: 'Is there a TV guide?', a: 'Yes, the EPG is part of every plan and appears in apps that support it, showing what is on now and next. See the [EPG help article](/support/getting-started/#epg-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms the payment options and activates your line in WhatsApp. This website never takes payment itself.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'When something goes wrong',
    items: [
      { q: 'How much internet speed do I need?', a: 'About 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable beats Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel does not open. What now?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I get help?', a: 'At any hour. WhatsApp messages about setup, playback and your account are answered 24/7.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. You give no card details and pay nothing. The team sends your test access in WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Open live channels, look at the TV guide and judge the picture on your own device and line. List the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is billed. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit covers one month on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets the price for my clients?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I receive the panel?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. StelloTV supports you, the reseller, on WhatsApp 24/7, and your clients can follow the public [install guides](/installation/).' },
];
