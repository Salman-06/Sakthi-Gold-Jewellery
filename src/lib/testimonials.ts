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
    name: 'Priya Sharma',
    title: 'Happy Customer',
    quote: 'The Emerald Envy Necklace I purchased is absolutely breathtaking. The quality is exceptional, and I receive compliments every time I wear it. Ganesh Gems is my go-to for fine jewelry!',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'woman smiling',
  },
  {
    id: 2,
    name: 'David Chen',
    title: 'Fiancé',
    quote: 'I bought the Sapphire Solitaire Ring for my proposal, and my fiancée was speechless. The team at Ganesh Gems was incredibly helpful in guiding me to the perfect choice. Thank you!',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'man portrait',
  },
  {
    id: 3,
    name: 'Ananya Rao',
    title: 'Jewelry Enthusiast',
    quote: 'As a collector, I am very particular about craftsmanship. The pieces from Ganesh Gems are not only beautiful but also impeccably made. Their collection is a treasure trove.',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'woman portrait',
  },
  {
    id: 4,
    name: 'Michael B.',
    title: 'Gift Giver',
    quote: 'I ordered the Pearl Grace Earrings for my wife\'s anniversary, and they were a huge hit. The online shopping experience was smooth, and the delivery was prompt. Highly recommended.',
    avatar: 'https://placehold.co/100x100',
    aiHint: 'smiling man',
  },
];
