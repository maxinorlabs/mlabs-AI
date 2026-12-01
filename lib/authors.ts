export type AuthorProfile = {
  name: string;
  role: string;
  linkedin: string;
  // Credited on their blog posts only; kept out of everything else, including Home's insights.
  blogOnly?: boolean;
};

export const authorProfiles: Record<string, AuthorProfile> = {
  'Samir Gupta': {
    name: 'Samir Gupta',
    role: 'Revenue, Growth & Ops',
    linkedin: 'https://www.linkedin.com/in/samirgupta1/',
  },
  'Amar Daing': {
    name: 'Amar Daing',
    role: 'Product, CX & GTM',
    linkedin: 'https://www.linkedin.com/in/amar-daing/',
  },
  'Parool Duggal': {
    name: 'Parool Duggal',
    role: 'People & Org Dev',
    linkedin: 'https://www.linkedin.com/in/parool-duggal-1b651713/',
  },
  'Alok Kumar': {
    name: 'Alok Kumar',
    role: 'AI & Tech',
    linkedin: 'https://www.linkedin.com/in/alok02/',
  },
  'Rajesh Ramanathan': {
    name: 'Rajesh Ramanathan',
    role: 'Fintech',
    linkedin: 'https://www.linkedin.com/in/rajeshramanathan/',
    blogOnly: true,
  },
  'Priyabrata Padhi': {
    name: 'Priyabrata Padhi',
    role: 'Consumer Marketing',
    linkedin: 'https://www.linkedin.com/in/priyabratapadhi/',
  },
  'Dr Rachit Negi': {
    name: 'Dr Rachit Negi',
    role: 'Global Health & Government Partnerships',
    linkedin: 'https://www.linkedin.com/in/rachitnegi/',
  },
  'Saniya Fathima': {
    name: 'Saniya Fathima',
    role: "Research Associate, Founder's Office",
    linkedin: 'https://www.linkedin.com/in/saniya-f-369a98213/',
  },
  'Aman Sharma': {
    name: 'Aman Sharma',
    role: 'Product Growth, GTM & AI',
    linkedin: 'https://www.linkedin.com/in/aman-sharma-77243b2a0/',
  },
  'Pushkar Apte': {
    name: 'Pushkar Apte',
    role: 'Manager, Venture Operations',
    linkedin: 'https://www.linkedin.com/in/aptepushkar/',
  },
  'Zubair Patel': {
    name: 'Zubair Patel',
    role: 'Partner, Retail',
    linkedin: 'https://www.linkedin.com/in/zubairpatel/',
  },
};
