export const site = {
  phone: '+919944845945',
  whatsapp: 'https://wa.me/919944845945',
  instagram: 'https://www.instagram.com/studioorange_photography/',
  address: 'No. 334, Asiriyar Nagar, next to Tony&Guy Saloon, near Pachal Bridge, Pachchal, Tamil Nadu 635601, India.',
  rating: '5.0/5.0',
  reviews: 37,
  closing: '9:30 PM',
  logo: null,
  video: null,
  developerWhatsApp: null,
  shop: '/shop',
  booking: '/booking',
  quote: '/booking?source=quote',
  careers: '/careers',
  hiring: false,
  month: null
};

export const stats = ['Locations', 'Weddings', 'Years of Experience', 'Wedding Destinations']
  .map((label) => ({ label, value: null }));

export const reasons = [
  [
    'Meaningful Visual Storytelling',
    'Preserving the details and emotions that make each story unique.'
  ],
  [
    'Natural Moments & Genuine Emotions',
    'A focus on authentic expressions and meaningful moments.'
  ],
  [
    'Premium Quality & Creativity',
    'Thoughtful composition and a creative approach to photography.'
  ],
  [
    'Celebrating Cultures & Traditions',
    'Respecting the traditions that make every celebration special.'
  ]
];

export const stories = Array.from({ length: 2 }, () => ({
  name: null,
  description: null,
  image: null,
  url: null
}));

export const testimonials = Array.from({ length: 5 }, () => ({
  name: null,
  review: null,
  image: null
}));

export const instagram = Array.from({ length: 5 }, () => ({
  image: null,
  url: null
}));

export const faq = [
  'What photography and videography services does Studio Orange offer?',
  'What photography style does Studio Orange specialise in?',
  'Which wedding moments and ceremonies are included in your coverage?',
  'Do you offer pre-wedding, post-wedding and destination photography?',
  'Can we customise our wedding photography package?',
  'How early should we book our wedding photographer?',
  'When will we receive our edited wedding photographs and films?'
].map((question) => ({ question, answer: null }));

export const rewind = Array(6).fill(null);
export const featured = Array(8).fill(null);

export const traditional = [
  { title: 'Brahmin Wedding', slug: 'brahmin' },
  { title: 'Christian Wedding', slug: 'christian' },
  { title: 'Muslim Wedding', slug: 'muslim' },
  { title: 'Telugu Wedding', slug: 'telugu' },
  { title: 'Malayali Wedding', slug: 'malayali' },
  { title: 'North Indian Wedding', slug: '' }
].map(({ title, slug }) => ({
  title,
  image: null,
  url: slug ? `/weddings/${slug}` : '/weddings'
}));

export const blogs = Array.from({ length: 4 }, () => ({
  title: null,
  image: null,
  date: null,
  url: null
}));

export const content = {
  aboutImage: null,
  rewindUrl: '/monthly-rewind',
  bestUrl: '/best-of-2026',
  bestParagraphs: [],
  aboutParagraphs: [
    'Every celebration has its own story. Our approach focuses on the emotions and details that make those moments meaningful.',
    'From quiet expressions to shared celebrations, candid photography preserves the moments that unfold naturally.',
    'We believe photographs should bring you back to the memories that matter most.'
  ]
};
