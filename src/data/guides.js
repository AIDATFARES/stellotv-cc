import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the StelloTV team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your StelloTV details',
  body: 'Enter the [login type](/support/getting-started/#login-types) you were sent: Xtream Codes (server address, username, password) or an M3U link. Type the values by hand and watch the capital letters. A stray space after the password is the number one cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then save favourites',
  body: 'The first sign-in downloads the channel list and the TV guide, which may take a minute or two. When it finishes, open a group, start a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'A StelloTV plan or free trial, and the login the team sent you on WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details instead of pasting them. Look for capital letters, a zero that looks like the letter O, and check that the server address begins with “http://” and ends with its port number. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, use a cable if possible and pause large downloads on the same network. Also confirm you are within the screens of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists every step.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes almost any TV with an HDMI port a StelloTV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV linked to an Amazon account'],
    steps: [
      { title: 'Start Find, then Search', body: 'On the Fire TV home screen, highlight Find and pick Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait until the button reads Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is slow or quits on its own', a: 'Go to Settings → Applications → Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A nearly full stick is the usual culprit, so remove apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield download their players from Google Play. Once signed in, StelloTV feels like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device linked to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. On older Android TV models, open the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Open Settings → Apps, select the player and clear its cache and data. Restart through Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store with plenty of IPTV players. Some apps take your StelloTV login directly on the TV, others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your StelloTV M3U link or Xtream details. Other apps let you sign in on the TV. You can also send the code to the [StelloTV team](/contact/) and we will check it with you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'Store catalogues vary by country and model year. Ask us for another app that works on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player there and StelloTV streams straight on the TV without a box. The steps are very close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, press Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your StelloTV playlist. If not, enter the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired connections are steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, StelloTV plays in an App Store player that you control with the Siri Remote, a clean living-room setup. Guides for other devices are in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Go to the App Store', body: 'From the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Look for the player we suggested, choose Get and open it once the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads StelloTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (it normally starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the label to StelloTV [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “StelloTV”, type the portal URL exactly as it was sent and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The StelloTV channel list loads while it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” on start-up', a: 'Compare the MAC address you sent with the label, character by character, check the portal URL for typing errors and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, StelloTV goes with you on iPhone and iPad: to the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV uses a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has tips to reduce usage.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so StelloTV goes anywhere you have a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to the TV.' },
    ],
    troubleshooting: [
      { q: 'Playback ends when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store, or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch StelloTV in a native Mac App Store player or open the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your StelloTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Apps change often, so the [StelloTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
