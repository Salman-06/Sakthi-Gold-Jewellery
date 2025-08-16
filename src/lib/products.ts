export type Product = {
  id: number;
  name: string;
  price: number;
  category: 'Necklaces' | 'Rings' | 'Earrings' | 'Bracelets';
  material: 'Gold' | 'Silver' | 'Platinum';
  description: string;
  image: string;
  aiHint: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Emerald Envy Necklace',
    price: 1250,
    category: 'Necklaces',
    material: 'Gold',
    description: 'A stunning 18k gold necklace featuring a brilliant-cut emerald centerpiece, surrounded by a halo of sparkling diamonds. The perfect statement piece for any elegant occasion.',
    image: 'https://placehold.co/600x600',
    aiHint: 'emerald necklace',
  },
  {
    id: 2,
    name: 'Sapphire Solitaire Ring',
    price: 2100,
    category: 'Rings',
    material: 'Platinum',
    description: 'An exquisite platinum ring showcasing a deep blue, cushion-cut sapphire. The band is simple yet elegant, designed to highlight the stone\'s natural beauty.',
    image: 'https://placehold.co/600x600',
    aiHint: 'sapphire ring',
  },
  {
    id: 3,
    name: 'Diamond Drop Earrings',
    price: 950,
    category: 'Earrings',
    material: 'Silver',
    description: 'Elegant sterling silver drop earrings, each adorned with a pear-shaped diamond that catches the light beautifully. Ideal for both day and evening wear.',
    image: 'https://placehold.co/600x600',
    aiHint: 'diamond earrings',
  },
  {
    id: 4,
    name: 'Ruby Radiance Bracelet',
    price: 1800,
    category: 'Bracelets',
    material: 'Gold',
    description: 'A delicate 14k gold chain bracelet interspersed with vibrant, round-cut rubies. A symbol of passion and prosperity, this piece adds a touch of color to any outfit.',
    image: 'https://placehold.co/600x600',
    aiHint: 'ruby bracelet',
  },
  {
    id: 5,
    name: 'Celestial Diamond Necklace',
    price: 1500,
    category: 'Necklaces',
    material: 'Silver',
    description: 'Inspired by the night sky, this sterling silver necklace features a constellation of small, brilliant diamonds on a delicate chain.',
    image: 'https://placehold.co/600x600',
    aiHint: 'diamond necklace',
  },
  {
    id: 6,
    name: 'Royal Amethyst Ring',
    price: 800,
    category: 'Rings',
    material: 'Gold',
    description: 'A majestic 14k gold ring with a large, oval-cut amethyst. The rich purple hue is complemented by the warm gold setting.',
    image: 'https://placehold.co/600x600',
    aiHint: 'amethyst ring',
  },
  {
    id: 7,
    name: 'Pearl Grace Earrings',
    price: 650,
    category: 'Earrings',
    material: 'Silver',
    description: 'Timeless and classic, these sterling silver stud earrings feature lustrous freshwater pearls, perfect for adding a touch of sophistication.',
    image: 'https://placehold.co/600x600',
    aiHint: 'pearl earrings',
  },
  {
    id: 8,
    name: 'Opal Dream Bracelet',
    price: 1100,
    category: 'Bracelets',
    material: 'Platinum',
    description: 'A mesmerizing platinum bracelet featuring a row of iridescent opals that shimmer with a rainbow of colors.',
    image: 'https://placehold.co/600x600',
    aiHint: 'opal bracelet',
  },
];
