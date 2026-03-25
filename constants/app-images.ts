/**
 * Bundled JPEGs — offline-first. Each file is a distinct photo (no reuse across screens).
 * Strip embedded metadata after adding assets: `npm run strip-assets` (exiftool).
 */
export const AppImages = {
  logo: require('../assets/images/logo.png'),
  heroHome: require('../assets/images/hero-home.jpg'),
  heroDrawer: require('../assets/images/hero-drawer.jpg'),
  heroShows: require('../assets/images/hero-shows.jpg'),
  orderPageHero: require('../assets/images/order-page-hero.jpg'),
  orderDetailsHero: require('../assets/images/order-details-hero.jpg'),
  catBroadcast: require('../assets/images/cat-broadcast.jpg'),
  catProduction: require('../assets/images/cat-production.jpg'),
  catStudio: require('../assets/images/cat-studio.jpg'),
  catConsulting: require('../assets/images/cat-consulting.jpg'),
  svcFmDab: require('../assets/images/svc-fm-dab.jpg'),
  svcStreaming: require('../assets/images/svc-streaming.jpg'),
  svcVoice: require('../assets/images/svc-voice.jpg'),
  svcJingles: require('../assets/images/svc-jingles.jpg'),
  svcBooth: require('../assets/images/svc-booth.jpg'),
  svcRemote: require('../assets/images/svc-remote.jpg'),
  svcLicensing: require('../assets/images/svc-licensing.jpg'),
  svcGrowth: require('../assets/images/svc-growth.jpg'),
  blog1: require('../assets/images/blog-1.jpg'),
  blog2: require('../assets/images/blog-2.jpg'),
  blog3: require('../assets/images/blog-3.jpg'),
  /** Home “Expertise” carousel only — order flow uses cat-* files (no file reused across surfaces). */
  homeExpertiseBroadcast: require('../assets/images/home-expertise-broadcast.jpg'),
  homeExpertiseProduction: require('../assets/images/home-expertise-production.jpg'),
  homeExpertiseStudio: require('../assets/images/home-expertise-studio.jpg'),
  homeExpertiseConsulting: require('../assets/images/home-expertise-consulting.jpg'),
} as const;
