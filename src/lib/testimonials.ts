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
    avatar: 'https://placehold.co/100x100',
    aiHint: 'woman smiling',
  },
  {
    id: 2,
    name: 'Arun Kumar',
    title: 'Regular Customer',
    quote: 'For years, I\'ve trusted Shakthi Gold for all my gold purchases. Their BIS hallmarking gives me confidence in the purity, and their prices are always transparent. Highly recommended!',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'man portrait',
  },
  {
    id: 3,
    name: 'Deepa V.',
    title: 'Jewelry Enthusiast',
    quote: 'The antique collection at Shakthi Gold is simply breathtaking. Each piece tells a story. I found the most exquisite Jhumkas that I will cherish forever. A gem in Coimbatore!',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'woman portrait',
  },
  {
    id: 4,
    name: 'Suresh Menon',
    title: 'First-time Buyer',
    quote: 'The staff at Shakthi Gold were incredibly patient and helped me pick the perfect daily wear chain. The experience was wonderful, and I am very happy with my purchase.',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'smiling man',
  },
];
