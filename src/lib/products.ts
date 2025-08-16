export type Product = {
  id: number;
  name: string;
  price: number;
  category: 'Bridal Jewellery' | 'Daily Wear Gold' | 'Antique Jewellery' | 'Contemporary Designs';
  material: 'Gold' | 'Silver' | 'Platinum';
  description: string;
  image: string;
  aiHint: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Grand Temple Bridal Set',
    price: 360000,
    category: 'Bridal Jewellery',
    material: 'Gold',
    description: 'A magnificent 22k gold bridal set inspired by temple architecture, featuring intricate carvings and semi-precious stones. The epitome of tradition and grandeur for a bride\'s special day.',
    image: 'https://images.unsplash.com/photo-1641666017729-f2d414711372?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxHcmFuZCUyMFRlbXBsZSUyMEJyaWRhbCUyMFNldHxlbnwwfHx8fDE3NTUzNDM2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'gold bridal necklace',
  },
  {
    id: 2,
    name: 'Minimalist Gold Hoops',
    price: 28000,
    category: 'Daily Wear Gold',
    material: 'Gold',
    description: 'Elegant and lightweight 18k gold hoops, perfect for adding a touch of sophistication to your everyday look. Simple, yet undeniably chic.',
    image: 'https://images.unsplash.com/photo-1668677114345-437b9b697933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxNaW5pbWFsaXN0JTIwR29sZCUyMEhvb3BzfGVufDB8fHx8MTc1NTM0NDU1NXww&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'gold hoop earrings',
  },
  {
    id: 3,
    name: 'Antique Peacock Jhumkas',
    price: 96000,
    category: 'Antique Jewellery',
    material: 'Gold',
    description: 'Stunning antique-finish jhumkas crafted in 22k gold, designed in the shape of a peacock with intricate details and ruby-emerald embellishments. A timeless piece of art.',
    image: 'https://placehold.co/600x600',
    aiHint: 'antique gold earrings',
  },
  {
    id: 4,
    name: 'Geometric Gold Pendant',
    price: 44000,
    category: 'Contemporary Designs',
    material: 'Gold',
    description: 'A sleek and modern 18k gold pendant featuring a clean geometric design. This versatile piece is perfect for the modern woman who appreciates minimalist aesthetics.',
    image: 'https://placehold.co/600x600',
    aiHint: 'modern gold pendant',
  },
  {
    id: 5,
    name: 'Royal Kasumala Necklace',
    price: 304000,
    category: 'Bridal Jewellery',
    material: 'Gold',
    description: 'A traditional Kasumala or coin necklace made from 22k gold, featuring goddess Lakshmi engravings on each coin. This heritage piece is a symbol of prosperity and a must-have for brides.',
    image: 'https://placehold.co/600x600',
    aiHint: 'gold coin necklace',
  },
  {
    id: 6,
    name: 'Simple Gold Chain',
    price: 76000,
    category: 'Daily Wear Gold',
    material: 'Gold',
    description: 'A classic and durable 22k gold chain that is perfect for daily wear. It can be worn alone or with a pendant for a personalized touch.',
    image: 'https://placehold.co/600x600',
    aiHint: 'gold chain',
  },
  {
    id: 7,
    name: 'Vintage Mango Haram',
    price: 224000,
    category: 'Antique Jewellery',
    material: 'Gold',
    description: 'A beautiful antique mango-motif long necklace (haram) in 22k gold, studded with precious stones. This design has been cherished for generations for its cultural significance.',
    image: 'https://placehold.co/600x600',
    aiHint: 'antique mango necklace',
  },
  {
    id: 8,
    name: 'Rose Gold Wave Ring',
    price: 38400,
    category: 'Contemporary Designs',
    material: 'Gold',
    description: 'A chic and stylish ring crafted in 18k rose gold, featuring a delicate wave design. It represents a blend of modern fashion with timeless materials.',
    image: 'https://placehold.co/600x600',
    aiHint: 'rose gold ring',
  },
];
