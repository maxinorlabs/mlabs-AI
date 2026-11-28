// The partners as they appear on the Team page (names, roles, portraits). Shared by the Home hero's compass
// ring and the track-record section. Keep in step with app/team/page.tsx.
export const PARTNER_FACES = [
  { name: 'Samir Gupta', role: 'Founder & Managing Partner', image: '/team/samir-gupta-v3.webp' },
  { name: 'Amar Daing', role: 'Partner, Product & CX', image: '/team/amar-daing-v3.webp' },
  { name: 'Parool Duggal', role: 'Partner, HR & Org Development', image: '/team/parool-duggal-v3.webp' },
  { name: 'Alok Kumar', role: 'Partner, AI & Technology', image: '/team/alok-kumar-v3.webp' },
  { name: 'Priyabrata Padhi', role: 'Partner, Marketing', image: '/team/priyabrata-padhi-v3.webp' },
  { name: 'Dr Rachit Negi', role: 'Partner, Health', image: '/team/dr-rachit-negi-v3.webp' },
  { name: 'Manik Sood', role: 'Partner, Legal', image: '/team/manik-sood-v3.webp' },
  { name: 'Alok Lall', role: 'Partner, Strategy', image: '/team/alok-lall-v3.webp' },
  { name: 'Zubair Patel', role: 'Partner, Retail', image: '/team/zubair-patel-v3.webp' },
  { name: 'Soham Mondal', role: 'Partner, AI & Technology', image: '/team/soham-mondal-v3.webp' },
];

export type BenchMember = {
  name: string;
  slug: string;
  /** "Focus" in the content refresh. */
  focus: string;
  /** "Built at", as a list of companies. */
  builtAt: string[];
  image: string;
  eir?: boolean;
};

// The operator bench from the Website Content Refresh draft (17 Nov 2026): ten partners and two entrepreneurs in
// residence. Word for word from the draft, which is still under partner review.
export const BENCH: BenchMember[] = [
  { name: 'Samir Gupta', slug: 'samir-gupta', focus: 'Founder & Managing Partner', builtAt: ['SOLV', 'Bzinga', 'Paytm', 'Teleperformance', 'IZF'] },
  { name: 'Alok Lall', slug: 'alok-lall', focus: 'Strategy', builtAt: ['Microsoft India (25 years; COO, India & South Asia)'] },
  { name: 'Zubair Patel', slug: 'zubair-patel', focus: 'Retail', builtAt: ['Shoppers Stop', 'TCNS', 'Giordano', 'Future Group', 'Health & Glow'] },
  { name: 'Priyabrata Padhi', slug: 'priyabrata-padhi', focus: 'Marketing', builtAt: ['Britannia', 'ITC', 'United Breweries', 'Heineken India'] },
  { name: 'Alok Kumar', slug: 'alok-kumar', focus: 'AI & Technology', builtAt: ['ZEE5', 'SOLV', 'Standard Chartered', 'Fidelity', 'Oracle'] },
  { name: 'Soham Mondal', slug: 'soham-mondal', focus: 'AI & Technology', builtAt: ['Triveous', 'TheOutpost.ai', 'Google', 'IDEO', 'Cisco'] },
  { name: 'Amar Daing', slug: 'amar-daing', focus: 'Product & CX', builtAt: ['OYO', 'Airtel', 'Blinkit', 'Dineout', 'FREND'] },
  { name: 'Manik Sood', slug: 'manik-sood', focus: 'Legal', builtAt: ['ZEE5', 'Paytm E-Commerce', 'HealthKart', 'Law Grammar'] },
  { name: 'Dr Rachit Negi', slug: 'dr-rachit-negi', focus: 'Health', builtAt: ['World Bank', 'Operation Smile', 'PATH', 'AnginaX'] },
  { name: 'Parool Duggal', slug: 'parool-duggal', focus: 'HR & Org Development', builtAt: ['Teleperformance', 'Ecom Express', 'AuthBridge', 'bijnis'] },
  { name: 'Puneet Kolthe', slug: 'puneet-kolthe', focus: 'Entrepreneur in Residence, CX', builtAt: ['Heads Up For Tails', 'Arata', 'InTouch Solutions'], eir: true },
  { name: 'Aditi Agrawal', slug: 'aditi-agrawal', focus: 'Entrepreneur in Residence, Marketing', builtAt: ['StickyPins', 'AVYU India', 'My Campus Ambassador'], eir: true },
].map((member) => ({ ...member, image: `/team/${member.slug}-v3.webp` }));

export const benchMember = (name: string) => BENCH.find((member) => member.name === name);
