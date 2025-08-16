export type Testimonial = {
  id: number;
  name: string;
  title: string;
  quote: string;
  avatar: string;
  aiHint: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Mrs. Lakshmi',
    title: 'Happy Mother',
    quote: 'I bought a beautiful bridal set for my daughter\'s wedding from Shakthi Gold. The craftsmanship is outstanding and their customer service is top-notch. Truly a trusted family jeweller.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwaW5kaWFuJTIwd29tYW58ZW58MHx8fHwxNzU1NTcwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'woman smiling',
  },
  {
    id: 2,
    name: 'Arun Kumar',
    title: 'Regular Customer',
    quote: 'For years, I\'ve trusted Shakthi Gold for all my gold purchases. Their BIS hallmarking gives me confidence in the purity, and their prices are always transparent. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1615813967523-a891722a96b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU1NzA4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'man portrait',
  },
  {
    id: 3,
    name: 'Deepa V.',
    title: 'Jewelry Enthusiast',
    quote: 'The antique collection at Shakthi Gold is simply breathtaking. Each piece tells a story. I found the most exquisite Jhumkas that I will cherish forever. A gem in Coimbatore!',
    avatar: 'https://images.unsplash.com/photo-1620022348576-90294c03a45c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8fDE3NTU1NzA4ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'woman portrait',
  },
  {
    id: 4,
    name: 'Suresh Menon',
    title: 'First-time Buyer',
    quote: 'The staff at Shakthi Gold were incredibly patient and helped me pick the perfect daily wear chain. The experience was wonderful, and I am very happy with my purchase.',
    avatar: 'https://images.unsplash.com/photo-1594950444553-d64938834927?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwaW5kaWFuJTIwbWFufGVufDB8fHx8fDE3NTU1NzA5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'smiling man',
  },
];
