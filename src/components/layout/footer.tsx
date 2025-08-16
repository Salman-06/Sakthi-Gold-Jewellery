import { Twitter, Instagram, Facebook } from 'lucide-react';
import { Logo } from '@/components/icons/logo';
import Image from 'next/image';
import Link from 'next/link';


export default function Footer() {
  return (
    <footer className="bg-secondary/30 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Image src="https://placehold.co/40x40.png" alt="Shakthi Gold Jewellery Logo" width={36} height={36} data-ai-hint="logo jewellery" />
            <span className="font-headline text-xl text-primary">Shakthi Gold Jewellery</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Shakthi Gold Jewellery. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
