export const weddingCategories = [
  { label: 'All Weddings', slug: '', path: '/weddings' },
  { label: 'Outdoor', slug: 'outdoor' },
  { label: 'Muslim', slug: 'muslim' },
  { label: 'Christian', slug: 'christian' },
  { label: 'Brahmin', slug: 'brahmin' },
  { label: 'Telugu', slug: 'telugu' },
  { label: 'Hindu', slug: 'hindu' },
  { label: 'Engagement', slug: 'engagement' },
  { label: 'Malayali', slug: 'malayali' },
  { label: 'Punjabi', slug: 'punjabi' },
  { label: 'Sangeet', slug: 'sangeet' },
  { label: 'Haldi', slug: 'haldi' }
].map((item) => ({
  ...item,
  path: item.path || `/weddings/${item.slug}`
}));

export const babyCategories = [
  { label: 'Baby Photography', slug: '', path: '/baby-photography' },
  { label: 'Baby Shower', slug: 'baby-shower' },
  { label: 'Baby Shoots', slug: 'baby-shoots' },
  { label: 'Baby Bumps', slug: 'baby-bumps' },
  { label: 'Best Toddlers Photography', slug: 'toddlers' }
].map((item) => ({
  ...item,
  path: item.path || `/baby-photography/${item.slug}`
}));

export const galleryCategories = [
  { label: 'Bridal Portraits', slug: 'bridal-portraits', images: [] },
  { label: 'Couple Portraits', slug: 'couple-portraits', images: [] },
  { label: 'Groom Portraits', slug: 'groom-portraits', images: [] },
  { label: 'Jewellery', slug: 'jewellery', images: [] },
  { label: 'Rituals', slug: 'rituals', images: [] },
  { label: 'Candid Moments', slug: 'candid-moments', images: [] },
  { label: 'Outdoor', slug: 'outdoor', images: [] },
  { label: 'Pre-wedding Photography', slug: 'pre-wedding-photography', images: [] },
  { label: 'Post-wedding Photography', slug: 'post-wedding-photography', images: [] },
  { label: 'Videos', slug: 'videos', images: [] },
  { label: 'Candid Wedding Films', slug: 'candid-wedding-films', images: [] },
  { label: 'Outdoor Wedding Films', slug: 'outdoor-wedding-films', images: [] },
  { label: 'Short Stories', slug: 'short-stories', images: [] }
].map((item) => ({ ...item, path: `/gallery/${item.slug}` }));

export const destinationCategories = [
  'United States',
  'New Jersey',
  'Singapore',
  'Paris',
  'Muscat',
  'Jaipur',
  'Goa',
  'Santorini',
  'Bali',
  'Sri Lanka',
  'Andaman',
  'Kerala'
].map((label) => ({
  label,
  slug: label.toLowerCase().replace(/\s+/g, '-'),
  path: `/destination-weddings/${label.toLowerCase().replace(/\s+/g, '-')}`
}));

export const navbarMenus = [
  {
    label: 'Weddings',
    path: '/weddings',
    items: weddingCategories.map(({ label, path }) => ({ label, path }))
  },
  {
    label: 'Baby Photography',
    path: '/baby-photography',
    items: babyCategories.map(({ label, path }) => ({ label, path }))
  },
  {
    label: 'Gallery',
    path: '/gallery',
    items: [
      ...galleryCategories.slice(0, 6).map(({ label, path }) => ({ label, path })),
      {
        label: 'Outdoor',
        path: '/gallery/outdoor',
        children: galleryCategories.slice(7, 9).map(({ label, path }) => ({ label, path }))
      },
      {
        label: 'Videos',
        path: '/gallery/videos',
        children: galleryCategories.slice(10).map(({ label, path }) => ({ label, path }))
      }
    ]
  },
  {
    label: 'Destination Weddings',
    path: '/destination-weddings',
    items: destinationCategories.map(({ label, path }) => ({ label, path }))
  },
  {
    label: 'More',
    path: '/latest-shoots',
    items: [
      { label: 'About Us', path: '/about' },
      {
        label: 'Latest Shoots',
        path: '/latest-shoots',
        children: [
          { label: 'Monthly Rewind', path: '/monthly-rewind' },
          { label: 'Best of 2026', path: '/best-of-2026' },
          { label: 'Blogs', path: '/blogs' }
        ]
      }
    ]
  },
  {
    label: 'Locations',
    path: '/locations',
    items: [{ label: 'Pachchal – Tirupattur', path: '/locations' }]
  }
];
