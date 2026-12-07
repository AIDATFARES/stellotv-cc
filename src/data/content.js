/** Marketing content blocks. Every claim in this file must stay accurate for StelloTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Show all' },
  { id: 'sport', label: 'Sports' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'Domestic leagues, European cup ties and international breaks, each match listed with its kick-off time in the guide.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'League networks and one-channel-per-game feeds, so tonight’s fixture is easy to find even when a dozen games overlap.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, boxing nights and MMA cards are kept in their own groups and appear in the guide before they start.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library that keeps growing', text: 'Recent releases, classics and genre shelves inside the 200,000+ title VOD catalogue, each with a poster and a short plot line.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Full series, one season at a time', text: 'Choose a show, choose a season, press play. Begin at episode one or carry on from where you left off.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K shelf', text: 'Ultra HD channels and titles sit together, with Full HD versions nearby for older TVs and slower internet lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News channels at all hours', text: 'National and international bulletins round the clock, from the early morning headlines to breaking stories late at night.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and regional stations', text: 'Big networks with their local affiliates, grouped by city and showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Travel, nature, food, reality and music channels for the evenings when there is no big game on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programming are grouped separately, and most player apps can hide the adult groups with a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly movies in the on-demand library, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for households that follow two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Select 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to see it first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written for you. After payment is agreed, your [Xtream, M3U or MAG details](/support/getting-started/) come back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install the app and press play', text: 'Open the [guide for your device](/installation/), enter your login and the channel list loads. If anything is unclear, the team is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'st-netflix-4k-series': [1920, 952], 'st-anime-library': [1920, 951], 'st-disney-series': [1920, 951],
  'st-college-football-live': [1920, 951], 'st-nba-summer-league': [1920, 946], 'st-mlb-at-bat': [1920, 946],
  'st-general-news-hour': [1920, 947], 'st-world-news-live': [1920, 950], 'st-sports-studio-talk': [1920, 946],
  'st-f1-paddock': [1920, 946], 'st-ucl-replay-night': [1920, 952], 'st-ucl-replay-day': [1920, 950],
  'st-hbo-drama': [1920, 918], 'st-abc-morning-show': [1920, 980], 'st-cbs-saturday-feature': [1920, 971],
  'st-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('st-f1-paddock'), title: 'Grand prix day in the paddock', text: 'A motorsport group with channels in several languages and a paddock interview on screen before lights out.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('st-nba-summer-league'), title: 'One basketball game per channel', text: 'Each game has its own channel, and the player shows the closing minutes of a summer-league match.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('st-hbo-drama'), title: 'Premium drama channels', text: 'A period drama plays in the preview window while the rest of that premium group is listed beside it.' },
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('st-tsn-hockey'), title: 'Hockey with tonight’s schedule', text: 'A live NHL game in the window, a sports channel list on the left and the evening timeline below.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('st-netflix-4k-series'), title: 'Ultra HD series in poster form', text: 'Poster tiles with year and rating for a 4K series category, next to a long column of other series groups.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('st-ucl-replay-night'), title: 'Club football replay at night', text: 'A replay channel with the match clock and score in the corner of the picture.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('st-abc-morning-show'), title: 'A network and its local stations', text: 'Regional stations sorted by city, a morning show on air and the timeline showing the next programmes.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('st-anime-library'), title: 'Anime shelf with ratings', text: 'Long-running series and new seasons side by side, each tile showing a rating and a release year.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('st-college-football-live'), title: 'Saturday college football', text: 'A live game on a sports network while the group lists other matchups and their start times.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('st-mlb-at-bat'), title: 'A baseball channel for every game', text: 'Channels named after the teams and first pitch time, with a batter at the plate in the live window.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('st-general-news-hour'), title: 'General channels at news time', text: 'A group of general-entertainment channels, each showing its current programme, with an evening bulletin on air.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('st-disney-series'), title: 'Animated and family series', text: 'A family category ordered by date added, with cartoon and live-action artwork across the grid.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('st-ucl-replay-day'), title: 'A full match replayed by day', text: 'Another club-football replay channel, this time mid-match with the scoreline across the top.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('st-world-news-live'), title: 'World news that never stops', text: 'A news category where every channel lists its current show beside the live picture.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('st-sports-studio-talk'), title: 'A numbered premium sports package', text: 'Sports channels listed one by one while a studio analysis show runs in the player.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('st-cbs-saturday-feature'), title: 'A weekend story on a local channel', text: 'A regional station airing a Saturday feature, with the following shows lined up in the guide.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'main regions' },
];

export const features = [
  { icon: 'spark', title: '4K when your screen can show it', text: 'Many channels and titles run in 4K Ultra HD, the rest in Full HD. What you see also depends on your TV and on [your internet speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real programme guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you read the evening schedule instead of zapping blindly.' },
  { icon: 'devices', title: 'No new hardware to buy', text: 'Install a player app on [a device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or PC.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Choose the login type your app likes. The [login types article](/support/getting-started/#login-types) shows which one suits which app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Channels are sorted by genre and country, so the [line-up](/channels/) is quick to browse even with this many entries.' },
  { icon: 'screens', title: 'Up to 3 screens at once', text: 'Put the app on every device you own. The [screen count of your plan](/pricing/) is how many may play at the same moment.' },
  { icon: 'chat', title: 'Human help on WhatsApp', text: 'Write to the [support team](/support/) any time. A person checks your setup and replies with a fix, not a template.' },
  { icon: 'gift', title: 'A free trial before you pay', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and connection first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test it first', text: 'A [free trial](/free-trial/) lets you try StelloTV on your own screen before you spend anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) lists its length, screens and monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from around the world.' },
];
