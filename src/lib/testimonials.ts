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
    avatar: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBNZW58ZW58MHx8fHwxNzU1MzQ2ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'man portrait',
  },
  {
    id: 3,
    name: 'Deepa V.',
    title: 'Jewelry Enthusiast',
    quote: 'The antique collection at Shakthi Gold is simply breathtaking. Each piece tells a story. I found the most exquisite Jhumkas that I will cherish forever. A gem in Coimbatore!',
    avatar: 'https://images.unsplash.com/photo-1591980896142-4e36328411ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBmZW1hbGV8ZW58MHx8fHwxNzU1MzQ2ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'woman portrait',
  },
  {
    id: 4,
    name: 'Maria Menon',
    title: 'First-time Buyer',
    quote: 'The staff at Shakthi Gold were incredibly patient and helped me pick the perfect daily wear chain. The experience was wonderful, and I am very happy with my purchase.',
    avatar: 'https://images.unsplash.com/photo-1573165850883-9b0e18c44bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxJbmRpYW4lMjBXb21lbnxlbnwwfHx8fDE3NTUzNDY4Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    aiHint: 'smiling man',
  },
];
