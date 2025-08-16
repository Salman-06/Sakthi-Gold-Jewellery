import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProductCatalog from '@/components/product-catalog';
import TestimonialCarousel from '@/components/testimonial-carousel';
import ContactForm from '@/components/contact-form';
import SectionHeading from '@/components/section-heading';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function Home() {
  const aboutPoints = [
      "Purity you can trust – Every piece comes with a BIS hallmark.",
      "Exceptional craftsmanship – Designs that blend tradition and modernity.",
      "Transparent pricing – Honest making charges and no hidden costs.",
      "Customer-first service – A jewellery experience you’ll always cherish."
  ];

  const whyChooseUsPoints = [
    "100% BIS Hallmarked Jewellery",
    "Decades of Trust & Tradition in Coimbatore",
    "Wide Range of Designs – From Classic to Contemporary",
    "Transparent Pricing & Buyback Policies",
    "Personalized Customer Care",
    "Located in the Heart of Gandhipuram"
  ];


  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <section className="relative text-center py-20 lg:py-32 bg-gradient-to-b from-secondary to-background overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Image 
              src="https://placehold.co/1920x1080" 
              alt="elegant background pattern" 
              fill 
              style={{ objectFit: 'cover' }} 
              data-ai-hint="elegant pattern"
              priority
            />
          </div>
          <div className="container mx-auto px-4 relative">
            <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl text-primary drop-shadow-sm">Shakthi Gold Jewellery</h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">Where Tradition Meets Timeless Elegance</p>
            <a href="#catalog">
              <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform hover:scale-105">
                Explore Collection
              </Button>
            </a>
          </div>
        </section>

        <section id="about" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <SectionHeading title="Our Legacy of Trust" subtitle="About Shakthi Gold Jewellery" />
                <p className="text-muted-foreground mb-6">At Shakthi Gold Jewellery, we believe jewellery is not just an accessory—it’s an emotion, a memory, and a family treasure. Established with the vision of offering 100% BIS Hallmarked Gold Jewellery, we have become one of the most trusted jewellers in Coimbatore.</p>
                <ul className="space-y-3">
                  {aboutPoints.map((point, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary mr-3 mt-1 shrink-0" />
                      <span className="text-foreground/90">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                 <Image src="https://placehold.co/600x600" alt="Inside the jewellery store" width={600} height={600} className="rounded-lg shadow-xl" data-ai-hint="jewellery store interior" />
              </div>
            </div>
          </div>
        </section>
        
        <section id="catalog" className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <SectionHeading title="Explore Our Exquisite Range" subtitle="Our Collections" />
            <ProductCatalog />
          </div>
        </section>

        <section id="why-us" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
             <SectionHeading title="Why Choose Us?" subtitle="The Shakthi Gold Advantage" />
             <div className="max-w-4xl mx-auto">
                <Card>
                  <CardContent className="p-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
                     {whyChooseUsPoints.map((point, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-1 shrink-0" />
                        <span className="text-foreground/90">{point}</span>
                      </li>
                    ))}
                  </CardContent>
                </Card>
             </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <SectionHeading title="What Our Clients Say" subtitle="Stories of Elegance and Trust" />
            <TestimonialCarousel />
          </div>
        </section>

        <section id="contact" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading title="Get In Touch" subtitle="We're Here to Help You Shine" />
            <Card className="max-w-2xl mx-auto mt-8 p-6 md:p-8 shadow-xl border-2 border-primary/10">
              <p className="text-center text-muted-foreground mb-6">Have a question or a special request? Visit us at Gandhipuram, Coimbatore, or fill out the form below and we'll get back to you as soon as possible.</p>
              <ContactForm />
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
