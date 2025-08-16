import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProductCatalog from '@/components/product-catalog';
import TestimonialCarousel from '@/components/testimonial-carousel';
import ContactForm from '@/components/contact-form';
import AiOptimizer from '@/components/ai-optimizer';
import SectionHeading from '@/components/section-heading';
import { Card } from '@/components/ui/card';

export default function Home() {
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
            <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl text-primary drop-shadow-sm">Ganesh Gems</h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">Exquisite Jewelry for Every Occasion</p>
            <a href="#catalog">
              <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform hover:scale-105">
                Explore Collection
              </Button>
            </a>
          </div>
        </section>

        <section id="catalog" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading title="Our Collection" subtitle="Discover Your Next Treasure" />
            <ProductCatalog />
          </div>
        </section>
        
        <section id="ai-tool" className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <SectionHeading title="Image Optimizer" subtitle="AI-Powered for the Best Viewing Experience" />
            <Card className="max-w-4xl mx-auto mt-8 p-6 md:p-8 shadow-xl border-2 border-primary/10">
              <AiOptimizer />
            </Card>
          </div>
        </section>

        <section id="testimonials" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading title="What Our Clients Say" subtitle="Stories of Elegance and Trust" />
            <TestimonialCarousel />
          </div>
        </section>

        <section id="contact" className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <SectionHeading title="Get In Touch" subtitle="We're Here to Help You Shine" />
            <Card className="max-w-2xl mx-auto mt-8 p-6 md:p-8 shadow-xl border-2 border-primary/10">
              <p className="text-center text-muted-foreground mb-6">Have a question or a special request? Fill out the form below and we'll get back to you as soon as possible.</p>
              <ContactForm />
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
