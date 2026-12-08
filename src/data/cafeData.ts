import heroCafeImg from '../assets/images/hero_sazz_cafe_1796743996810.jpg';
import aboutInteriorImg from '../assets/images/about_cafe_interior_1796743997577.jpg';
import menuCoffeeImg from '../assets/images/menu_specialty_coffee_1796743997787.jpg';
import menuSandwichesImg from '../assets/images/menu_savory_sandwiches_1796743997351.jpg';
import menuDessertsImg from '../assets/images/menu_desserts_pastries_1796743999075.jpg';
import galleryBaristaImg from '../assets/images/gallery_barista_pour_1796743997832.jpg';

export interface CafeDetails {
  name: string;
  tagline: string;
  city: string;
  addressLine: string;
  neighborhoodNote: string;
  phoneDisplay: string;
  whatsappDigits: string;
  instagramHandle: string;
  instagramUrl: string;
  googleMapsUrl: string;
  email: string;
  hoursSummary: string;
  hoursDaily: { label: string; time: string; note: string }[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  dietary: 'Veg' | 'Vegan Option' | 'Egg';
  signature?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  placeholderLabel: string;
  items: MenuItem[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  placeholderSlot: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface GuestReview {
  id: string;
  author: string;
  visitType: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

/**
 * Update your real Sazz Cafe details here before deploying to GitHub Pages.
 * Replace placeholder phone, street address, and Instagram handle with your exact listing details.
 */
export const CAFE_DETAILS: CafeDetails = {
  name: 'Sazz Cafe',
  tagline: 'Specialty coffee, toasted sourdough & slow mornings in Chennai.',
  city: 'Chennai, Tamil Nadu, India',
  addressLine: 'Update Street Address (see Google listing), Chennai, Tamil Nadu',
  neighborhoodNote: 'Open daily for early espresso runs, unhurried lunches, and late-night desserts.',
  phoneDisplay: '+91 98400 00000',
  whatsappDigits: '919840000000',
  instagramHandle: '@sazzcafe.chennai',
  instagramUrl: 'https://instagram.com/',
  googleMapsUrl: 'https://share.google/fTA70qpCq6tIBRBmh',
  email: 'hello@sazzcafe.in',
  hoursSummary: 'Open Everyday · 6:00 AM – 11:30 PM',
  hoursDaily: [
    {
      label: 'Monday – Friday',
      time: '6:00 AM – 11:30 PM',
      note: 'Early pour-overs from 6 AM',
    },
    {
      label: 'Saturday – Sunday',
      time: '6:00 AM – 11:30 PM',
      note: 'Full all-day kitchen & bakes',
    },
    {
      label: 'Kitchen & Bakes',
      time: '7:00 AM – 11:00 PM',
      note: 'Last hot plate at 11:00 PM',
    },
  ],
};

export const HERO_MEDIA = {
  image: heroCafeImg,
  alt: 'Placeholder Hero Photo — Sunlit specialty coffee bar and warm wooden interior at Sazz Cafe in Chennai',
  placeholderLabel: 'Hero Image Slot · Replace with your Sazz Cafe wide interior shot',
};

export const ABOUT_MEDIA = {
  image: aboutInteriorImg,
  alt: 'Placeholder Interior Photo — Cozy sunlit wooden table with rattan chairs and indoor plants at Sazz Cafe',
  placeholderLabel: 'About Interior Slot · Replace with your Sazz Cafe seating corner photo',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee',
    title: 'Coffee & Espresso',
    subtitle: 'Dialed-in South Indian single-origin beans roasted weekly for clean sweetness and velvet body.',
    image: menuCoffeeImg,
    imageAlt: 'Placeholder Coffee Photo — Speckled ceramic flat white and citrus espresso tonic on limestone table',
    placeholderLabel: 'Coffee Category Slot',
    items: [
      {
        id: 'flat-white',
        name: 'House Flat White',
        description: 'Double ristretto pulled from Chikmagalur estate arabica with silky microfoam.',
        priceInr: 220,
        dietary: 'Veg',
        signature: true,
      },
      {
        id: 'madras-cortado',
        name: 'Jaggery & Cardamom Cortado',
        description: 'Equal parts bold espresso and textured milk kissed with organic palm jaggery and crushed green cardamom.',
        priceInr: 240,
        dietary: 'Veg',
        signature: true,
      },
      {
        id: 'v60-pour',
        name: 'Single-Origin V60 Pour Over',
        description: 'Hand-brewed light-medium roast with bright notes of mandarin, toasted almond, and cane sugar.',
        priceInr: 250,
        dietary: 'Vegan Option',
      },
      {
        id: 'espresso-tonic',
        name: 'Citrus Espresso Tonic',
        description: 'Chilled double shot layered over crisp botanical tonic water, dehydrated orange, and fresh rosemary.',
        priceInr: 260,
        dietary: 'Vegan Option',
        signature: true,
      },
      {
        id: 'dirty-matcha',
        name: 'Iced Ceremonial Matcha Latte',
        description: 'First-harvest Uji matcha whisked to order over cold oat or dairy milk.',
        priceInr: 290,
        dietary: 'Vegan Option',
      },
      {
        id: 'vietnamese-iced',
        name: 'Velvet Condensed Iced Coffee',
        description: 'Slow-dripped dark roast shaken over ice with house-sweetened milk.',
        priceInr: 230,
        dietary: 'Veg',
      },
    ],
  },
  {
    id: 'sandwiches',
    title: 'Sourdough & Sandwiches',
    subtitle: 'Naturally fermented sourdough loaves toasted golden with bright herb spreads and warm fillings.',
    image: menuSandwichesImg,
    imageAlt: 'Placeholder Sandwich Photo — Toasted sourdough tartine with whipped ricotta and roasted cherry tomatoes',
    placeholderLabel: 'Sandwiches Category Slot',
    items: [
      {
        id: 'ricotta-tomato-tartine',
        name: 'Whipped Ricotta & Blistered Tomato Tartine',
        description: 'Thick-cut country sourdough with lemon-herb whipped ricotta, slow-roasted cherry tomatoes, and basil oil.',
        priceInr: 360,
        dietary: 'Veg',
        signature: true,
      },
      {
        id: 'pesto-panini',
        name: 'Charred Pesto & Mozzarella Panini',
        description: 'Pressed sourdough panini layered with house basil pesto, fresh mozzarella, and sun-dried tomatoes.',
        priceInr: 380,
        dietary: 'Veg',
      },
      {
        id: 'mushroom-truffle-melt',
        name: 'Garlic Mushroom & Aged Cheddar Melt',
        description: 'Thyme-sauteed button and cremini mushrooms, caramelized onions, and sharp cheddar on grilled sourdough.',
        priceInr: 390,
        dietary: 'Veg',
        signature: true,
      },
      {
        id: 'avocado-dukkah',
        name: 'Smashed Avocado & Toasted Dukkah Toast',
        description: 'Lime-dressed avocado, pickled shallots, sesame-spice dukkah, and microgreens on seeded sourdough.',
        priceInr: 410,
        dietary: 'Vegan Option',
      },
      {
        id: 'brioche-egg-club',
        name: 'Soft-Scrambled Brioche Club',
        description: 'Fluffy folded eggs, black pepper aioli, cheddar, and crisp greens inside a butter-toasted brioche bun.',
        priceInr: 350,
        dietary: 'Egg',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts & House Bakes',
    subtitle: 'Small-batch pastries, warm tarts, and chilled cheesecakes baked fresh through the day.',
    image: menuDessertsImg,
    imageAlt: 'Placeholder Desserts Photo — Burnt Basque cheesecake slice, golden croissant, and dark chocolate tart',
    placeholderLabel: 'Desserts Category Slot',
    items: [
      {
        id: 'basque-cheesecake',
        name: 'Caramelized Basque Cheesecake',
        description: 'Deeply bronzed crust giving way to an ultra-creamy vanilla bean center, finished with flaky sea salt.',
        priceInr: 320,
        dietary: 'Egg',
        signature: true,
      },
      {
        id: 'dark-choc-tart',
        name: '70% Dark Chocolate Ganache Tart',
        description: 'Crisp cocoa sablé shell filled with velvety single-origin South Indian dark chocolate ganache.',
        priceInr: 290,
        dietary: 'Veg',
        signature: true,
      },
      {
        id: 'butter-croissant',
        name: 'Laminated Butter Croissant',
        description: 'Twenty-seven flaky, honeycombed layers baked crisp and warm every morning at 6:00 AM.',
        priceInr: 190,
        dietary: 'Veg',
      },
      {
        id: 'tiramisu-cup',
        name: 'Sazz Espresso Tiramisu',
        description: 'Savoiardi soaked in fresh house espresso, layered with whipped mascarpone and dusted in Dutch cocoa.',
        priceInr: 340,
        dietary: 'Egg',
      },
      {
        id: 'cardamom-loaf',
        name: 'Warm Pistachio & Cardamom Tea Cake',
        description: 'Tender almond-crumb slice glazed lightly with honey citrus syrup and crushed roasted pistachios.',
        priceInr: 220,
        dietary: 'Veg',
      },
    ],
  },
  {
    id: 'specials',
    title: 'All-Day Cafe Specials',
    subtitle: 'Hearty bowls and seasonal pairings built for morning catch-ups or late-evening hangs.',
    image: galleryBaristaImg,
    imageAlt: 'Placeholder Barista Photo — Barista pouring silky latte art at the Sazz Cafe espresso bar',
    placeholderLabel: 'Specials Category Slot',
    items: [
      {
        id: 'morning-combo',
        name: '6 AM Sunrise Pair',
        description: 'Any classic hot coffee or iced latte paired with a warm laminated butter croissant.',
        priceInr: 350,
        dietary: 'Veg',
        signature: true,
      },
      {
        id: 'granola-bowl',
        name: 'House Honey-Oat Granola & Berry Bowl',
        description: 'Slow-toasted maple pecan granola over chilled Greek yogurt with seasonal fruit and chia.',
        priceInr: 310,
        dietary: 'Veg',
      },
      {
        id: 'truffle-fries',
        name: 'Parmesan & Rosemary Crisp Wedges',
        description: 'Twice-cooked potato wedges tossed with rosemary salt, aged cheese, and garlic herb dip.',
        priceInr: 270,
        dietary: 'Veg',
      },
      {
        id: 'affogato-sundae',
        name: 'Late-Night Espresso Affogato',
        description: 'Two scoops of Madagascar vanilla bean gelato drowned in a piping hot double shot of espresso.',
        priceInr: 280,
        dietary: 'Veg',
        signature: true,
      },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: heroCafeImg,
    alt: 'Placeholder Gallery 01 — Sunlit espresso bar and morning seating at Sazz Cafe',
    caption: 'Sunlit morning counter · 6:00 AM opening pour',
    placeholderSlot: 'Photo Slot 01 · Hero / Main Counter',
    aspect: 'landscape',
  },
  {
    id: 'g2',
    src: menuCoffeeImg,
    alt: 'Placeholder Gallery 02 — Speckled ceramic latte art and citrus espresso tonic',
    caption: 'House Flat White & Citrus Espresso Tonic',
    placeholderSlot: 'Photo Slot 02 · Signature Drinks',
    aspect: 'landscape',
  },
  {
    id: 'g3',
    src: aboutInteriorImg,
    alt: 'Placeholder Gallery 03 — Quiet corner table with rattan seating and monstera plants',
    caption: 'Calm reading corner by the sunlit window',
    placeholderSlot: 'Photo Slot 03 · Cozy Corner Seating',
    aspect: 'portrait',
  },
  {
    id: 'g4',
    src: menuSandwichesImg,
    alt: 'Placeholder Gallery 04 — Sourdough ricotta tartine and crisp herb panini',
    caption: 'Toasted sourdough tartines & pressed paninis',
    placeholderSlot: 'Photo Slot 04 · Savory Kitchen',
    aspect: 'landscape',
  },
  {
    id: 'g5',
    src: galleryBaristaImg,
    alt: 'Placeholder Gallery 05 — Barista pouring velvety steamed milk at the wooden bar',
    caption: 'Hand-poured espresso craft behind the bar',
    placeholderSlot: 'Photo Slot 05 · Barista Craft',
    aspect: 'square',
  },
  {
    id: 'g6',
    src: menuDessertsImg,
    alt: 'Placeholder Gallery 06 — Caramelized Basque cheesecake, croissant, and chocolate tart',
    caption: 'Basque cheesecake, warm croissants & dark tarts',
    placeholderSlot: 'Photo Slot 06 · Desserts & Bakes',
    aspect: 'landscape',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'r1',
    author: 'Ananya Krishnan',
    visitType: 'Morning Coffee Regular · Chennai',
    rating: 5,
    quote:
      'Finally a spot open at 6 AM where the espresso is dialed in properly. Quiet sunlight, warm wood tables, and the jaggery cardamom cortado hits the spot every single morning.',
    dateLabel: '2 weeks ago',
  },
  {
    id: 'r2',
    author: 'Rohan Subramanian',
    visitType: 'Weekend Brunch & Work Session',
    rating: 5,
    quote:
      'Came for a quick flat white and stayed three hours. The whipped ricotta sourdough tartine and Basque cheesecake feel thoughtfully made rather than rushed cafe fare.',
    dateLabel: '1 month ago',
  },
  {
    id: 'r3',
    author: 'Meera & Karthik V.',
    visitType: 'Late-Night Dessert Visit',
    rating: 5,
    quote:
      'Being open until 11:30 PM makes Sazz our go-to post-dinner spot in Chennai. Cozy lighting, genuinely friendly staff, and an unbeatable dark chocolate ganache tart.',
    dateLabel: '3 weeks ago',
  },
];
