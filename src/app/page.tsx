import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProductCatalog from '@/components/product-catalog';
import TestimonialCarousel from '@/components/testimonial-carousel';
import ContactForm from '@/components/contact-form';
import SectionHeading from '@/components/section-heading';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, MapPin } from 'lucide-react';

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
              src="https://images.unsplash.com/photo-1599256038207-baff51528c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZ29sZCUyMHBhdHRlcm58ZW58MHx8fHwxNzU1NTcwNzY4fDA&ixlib=rb-4.1.0&q=80&w=1080" 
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
                 <Image src="https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxqZXdlbGxlcnklMjB8ZW58MHx8fHwxNzU1MzQzNjU2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Inside the jewellery store" width={600} height={600} className="rounded-lg shadow-xl" data-ai-hint="jewellery store interior" />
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
            <SectionHeading title="Get In Touch" subtitle="Visit Us or Send a Message" />
            <div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-2 gap-12">
              <Card className="p-6 md:p-8 shadow-xl border-2 border-primary/10">
                 <h3 className="text-2xl font-bold text-primary mb-4">Contact Form</h3>
                <p className="text-muted-foreground mb-6">Have a question or a special request? Fill out the form below and we'll get back to you as soon as possible.</p>
                <ContactForm />
              </Card>
              <div className="flex flex-col">
                <Card className="p-6 md:p-8 shadow-xl border-2 border-primary/10 flex-grow">
                   <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                     <MapPin className="h-7 w-7"/> 
                     Our Location
                   </h3>
                  <p className="text-muted-foreground mb-4">
                    Visit us at our showroom in the heart of Coimbatore to explore our collections in person.
                  </p>
                  <address className="not-italic text-foreground/90 font-semibold mb-4">
                    Shakthi Gold Jewellery<br/>
                    Gandhipuram, Coimbatore, Tamil Nadu
                  </address>
                  <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border">
                     <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15665.71375338677!2d76.96345094999999!3d11.00551845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859a49c4f1145%3A0x6c6469499709f13!2sGandhipuram%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                      width="100%" 
                      height="100%" 
                      style={{ border:0 }} 
                      allowFullScreen={true}
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Shakthi Gold Jewellery Location"
                    ></iframe>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
