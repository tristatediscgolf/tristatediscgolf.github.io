export const siteConfig = {
  title: 'Tri-State Disc Golf Association',
  tagline: 'Disc Golf Across Massachusetts, Vermont, & New Hampshire',
  description:
    'The Tri-State Disc Golf Association supports disc golf across Massachusetts, Vermont, and New Hampshire with local course information, events, leagues, and community news.',
  clubName: 'Tri-State Disc Golf Association',
  shortName: 'Tri-State DGA',
  logo: '/images/tri-state-logo.png',
  defaultImage: '/images/default-hero.jpg',
  pdgaURL: 'https://www.pdga.com',
  // UDisc course map centered on the tri-state corner (near Brattleboro, VT)
  udiscURL: 'https://udisc.com/courses?latitude=42.85&longitude=-72.56',
  // Display name for the series. The API still calls it "Tri-State Tour".
  seriesName: 'Tri-State Series',
  // Series seasons, schedules, and standings. Season and division files are found from this index.
  tourApiURL: 'https://evankkerns.github.io/leaderboarder/api/tours/tri-state/index.json',
  // Leave blank to hide email links until the association has an address
  email: '',
  menu: [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about/' },
    { name: 'Series', url: '/series/' },
    { name: 'Courses', url: '/courses/' },
    { name: 'Leagues', url: '/leagues/' },
    { name: 'Clubs', url: '/clubs/' },
    { name: 'News', url: '/news/' }
  ]
};
