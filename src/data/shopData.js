export const SHOP_INFO = {
  name: 'Sugar House',
  subtitle: 'Cakes & More...',
  badge: 'Live Cake',
  slogan: 'Sweet Moments Make Life Better',
  wallQuote: 'Made Right Before Your Eyes',
  loyaltyQuote: 'Because you deserve a little extra sweetness',
  loyaltyRule: '10 STAMPS = 20% OFF on your next purchase',
  address: 'Shop No. 2, Prince View Appt., Opp. Naaz Studio, JT Road, Nani Daman - 396 210',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sugar+House+Cakes+JT+Road+Nani+Daman+396210',
  phones: ['99255 85737', '72659 00077'],
  whatsappNumber: '919925585737',
  instagramHandle: 'sugarhouse_livecake_daman',
  instagramUrl: 'https://www.instagram.com/sugarhouse_livecake_daman/',
  followers: '3.8K+',
  postsCount: '1,063+',
  timings: '9:30 AM – 10:30 PM (Open All Days)',
  staffDemoPin: '1234',
}

export const HIGHLIGHTS = [
  { id: 'king', label: 'King Cake', emoji: '👑', filter: 'Theme & 2-Tier' },
  { id: 'stand', label: 'Stand Cake', emoji: '🎂', filter: 'Theme & 2-Tier' },
  { id: 'bento', label: 'Bento Cake', emoji: '🎀', filter: 'Live & Ruffled' },
  { id: 'cheese', label: 'Cheesecake', emoji: '🍰', filter: 'Café & More' },
  { id: 'rose', label: 'Rose Cake', emoji: '🌹', filter: 'Live & Ruffled' },
  { id: 'train', label: 'Train Cake', emoji: '🚂', filter: 'Theme & 2-Tier' },
  { id: 'bomb', label: 'Bomb Cake', emoji: '💣', filter: 'Theme & 2-Tier' },
  { id: 'waffles', label: 'Molten & Waffles', emoji: '🧇', filter: 'Café & More' },
]

export const MENU_CATEGORIES = ['All', 'Live & Ruffled', 'Theme & 2-Tier', 'Café & More']

export const MENU_ITEMS = [
  {
    id: 'rose-wreath',
    name: 'Red Rose Wreath Ruffled Cake',
    category: 'Live & Ruffled',
    image: '/images/cake-rose-wreath.jpg',
    tag: 'Most Loved • 190+ Likes',
    description:
      'Signature vertically pleated fresh cream cake crowned with fresh red roses, baby’s breath & satin ribbon bows.',
    weights: [
      { label: '500g', price: 550 },
      { label: '1 kg', price: 980 },
      { label: '1.5 kg', price: 1450 },
    ],
    prepTime: 'Live in 30 mins',
  },
  {
    id: 'pink-butterfly',
    name: '2-Tier Pink Fairy & Butterfly Cake',
    category: 'Theme & 2-Tier',
    image: '/images/cake-pink-butterfly.jpg',
    tag: 'Birthday Special',
    description:
      'Two-tier pastel pink ombre celebration cake with 3D translucent butterflies, gold spheres & fairy topper.',
    weights: [
      { label: '1.5 kg', price: 1550 },
      { label: '2 kg', price: 2050 },
      { label: '3 kg', price: 2950 },
    ],
    prepTime: 'Same Day / Advance',
  },
  {
    id: 'princess-unicorn',
    name: 'Princess & Unicorn Rainbow Cake',
    category: 'Theme & 2-Tier',
    image: '/images/cake-princess-unicorn.jpg',
    tag: 'Kids Favourite',
    description:
      'Pastel sky-blue fresh cream cake featuring princess & unicorn art, pearl sprinkles, 3D butterflies & rainbow topper.',
    weights: [
      { label: '500g', price: 580 },
      { label: '1 kg', price: 1050 },
      { label: '1.5 kg', price: 1520 },
    ],
    prepTime: 'Live in 45 mins',
  },
  {
    id: 'white-gown',
    name: 'White Ribbon Dress Gown Cake',
    category: 'Live & Ruffled',
    image: '/images/cake-white-gown.jpg',
    tag: 'Trending • 182 Likes',
    description:
      'Sculpted piped-cream gown silhouette with a bold red satin waist bow and fresh red rose border.',
    weights: [
      { label: '1 kg', price: 1150 },
      { label: '1.5 kg', price: 1650 },
      { label: '2 kg', price: 2150 },
    ],
    prepTime: 'Same Day / Advance',
  },
  {
    id: 'space-astronaut',
    name: 'Space & Astronaut Galaxy Cake',
    category: 'Theme & 2-Tier',
    image: '/images/cake-space-astronaut.jpg',
    tag: 'Custom Theme',
    description:
      'Blue-to-teal galaxy gradient cake with fondant astronaut, rocket, planets & white chocolate-ball clusters.',
    weights: [
      { label: '1 kg', price: 1100 },
      { label: '1.5 kg', price: 1600 },
      { label: '2 kg', price: 2100 },
    ],
    prepTime: 'Same Day / Advance',
  },
  {
    id: 'rose-bouquet',
    name: 'Royal Rose Bouquet Ruffled Cake',
    category: 'Live & Ruffled',
    image: '/images/cake-rose-bouquet.jpg',
    tag: 'Anniversary Pick',
    description:
      'Elegant white wafer-pleated cake on a gold board topped with a lush bouquet of red roses & satin ribbons.',
    weights: [
      { label: '500g', price: 580 },
      { label: '1 kg', price: 1050 },
      { label: '2 kg', price: 1980 },
    ],
    prepTime: 'Live in 30 mins',
  },
  {
    id: 'molten-cookie',
    name: 'Warm Molten Cookie & Ice Cream',
    category: 'Café & More',
    image: '/images/cake-rose-wreath.jpg',
    tag: 'Café Best-Seller',
    description:
      'Freshly baked warm chocolate lava cookie served with a creamy vanilla scoop. Also try Mango Tubs, Waffles & Cookies!',
    weights: [
      { label: 'Single', price: 180 },
      { label: 'Combo (2)', price: 340 },
    ],
    prepTime: 'Ready in 10 mins',
    isCafeItem: true,
  },
  {
    id: 'bakery-biscuits',
    name: 'Fresh Pastries, Waffles & Biscuits',
    category: 'Café & More',
    image: '/images/shop-storefront.jpg',
    tag: '100% Pure Veg',
    description:
      'Daily baked eggless pastries, crispy Belgian waffles, jeera/butter biscuits & jar cheesecakes at our JT Road counter.',
    weights: [
      { label: 'Pastry Box (4)', price: 280 },
      { label: 'Biscuits (250g)', price: 160 },
    ],
    prepTime: 'Available Walk-In',
    isCafeItem: true,
  },
]

export const FLAVOUR_OPTIONS = [
  'Dutch Chocolate Truffle',
  'Black Forest',
  'Pineapple Fresh Cream',
  'Butterscotch Crunch',
  'Red Velvet Cream Cheese',
  'Belgian Choco Chip',
  'Mango Cream Special',
  'Rasmalai / Kesar Pista',
]
