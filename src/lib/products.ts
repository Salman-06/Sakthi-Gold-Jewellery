export type Product = {
  id: number;
  name: string;
  price: number;
  category: 'Bridal Jewellery' | 'Daily Wear Gold' | 'Antique Jewellery' | 'Contemporary Designs' | 'Rings' | 'Necklaces' | 'Chains' | 'Bracelets';
  material: 'Gold' | 'Silver' | 'Platinum';
  description: string;
  image: string;
  aiHint: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Solitaire Diamond Ring',
    price: 85000,
    category: 'Rings',
    material: 'Gold',
    description: 'An elegant 18k white gold solitaire ring, featuring a brilliant-cut diamond. A timeless symbol of love and sophistication.',
    image: 'https://images.unsplash.com/photo-1742240439165-60790db1ee93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxTb2xpdGFpcmUlMjBEaWFtb25kJTIwUmluZ3xlbnwwfHx8fDE3NTUzNTA5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'diamond ring',
  },
  {
    id: 2,
    name: 'Antique Gold Band',
    price: 62000,
    category: 'Rings',
    material: 'Gold',
    description: 'A beautifully crafted 22k gold band with intricate antique carvings. Perfect for those who appreciate traditional designs.',
    image: 'https://images.unsplash.com/photo-1708221382764-299d9e3ad257?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8QW50aXF1ZSUyMEdvbGQlMjBCYW5kfGVufDB8fHx8MTc1NTM1MTAyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'gold band',
  },
  {
    id: 3,
    name: 'Layered Gold Necklace',
    price: 155000,
    category: 'Necklaces',
    material: 'Gold',
    description: 'A stunning multi-layered necklace in 22k gold, combining delicate chains for a contemporary and fashionable look.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxsYXllcmVkJTIwZ29sZCUyMG5lY2tsYWNlfGVufDB8fHx8fDE3NTU1NjY4NTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'gold necklace',
  },
  {
    id: 4,
    name: 'Pearl and Gold Choker',
    price: 98000,
    category: 'Necklaces',
    material: 'Gold',
    description: 'An exquisite choker necklace featuring freshwater pearls set in 18k gold. A perfect blend of classic elegance and modern style.',
    image: 'https://images.unsplash.com/photo-1722410180670-b6d5a2e704fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8UGVhcmwlMjBhbmQlMjBHb2xkJTIwQ2hva2VyJTIwbmVja2xhY2V8ZW58MHx8fHwxNzU1MzUxMTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'pearl necklace',
  },
  {
    id: 5,
    name: 'Classic Figaro Chain',
    price: 89000,
    category: 'Chains',
    material: 'Gold',
    description: 'A timeless 22k gold Figaro chain, known for its pattern of alternating small and large links. A versatile piece for any occasion.',
    image: 'https://images.unsplash.com/photo-1600024914867-d3348f8c74e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxDbGFzc2ljJTIwRmlnYXJvJTIwQ2hhaW58ZW58MHx8fHwxNzU1MzUxMTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'gold chain',
  },
  {
    id: 6,
    name: 'Sleek Box Chain',
    price: 72000,
    category: 'Chains',
    material: 'Gold',
    description: 'A modern and durable 18k gold box chain. Its smooth, four-sided design gives it a sleek and polished look, perfect for daily wear.',
    image: 'https://images.unsplash.com/photo-1648370419255-b265731f6450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxTbGVlayUyMEJveCUyMENoYWlufGVufDB8fHx8MTc1NTM1MTE4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'sleek chain',
  },
  {
    id: 7,
    name: 'Diamond Tennis Bracelet',
    price: 210000,
    category: 'Bracelets',
    material: 'Gold',
    description: 'A luxurious 18k white gold tennis bracelet, lined with a continuous strand of brilliant diamonds. The ultimate statement of elegance.',
    image: 'https://images.unsplash.com/photo-1716537817238-13298c24016f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxEaWFtb25kJTIwVGVubmlzJTIwQnJhY2VsZXR8ZW58MHx8fHwxNzU1MzUxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'diamond bracelet',
  },
  {
    id: 8,
    name: 'Engraved Gold Bangle',
    price: 135000,
    category: 'Bracelets',
    material: 'Gold',
    description: 'A traditional 22k gold bangle with intricate hand-engraved details. This timeless piece can be worn alone or stacked for a richer look.',
    image: 'https://images.unsplash.com/photo-1606293926249-ed22e446d476?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8RW5ncmF2ZWQlMjBHb2xkJTIwQmFuZ2xlfGVufDB8fHx8MTc1NTM1MTI4NXww&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'gold bangle',
  },
];
