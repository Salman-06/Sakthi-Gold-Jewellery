import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/products";
import ImageZoom from "./image-zoom";
import { Gem, ShoppingCart } from "lucide-react";

type ProductDetailModalProps = {
  product: Product | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function ProductDetailModal({ product, isOpen, onOpenChange }: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-2">
          <ImageZoom src={product.image} alt={product.name} aiHint={product.aiHint} />
          <div className="flex flex-col justify-center">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold text-primary mb-2">{product.name}</DialogTitle>
              <div className="flex gap-2 mb-4">
                <Badge variant="secondary">{product.category}</Badge>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  <Gem className="h-3 w-3 mr-1" />
                  {product.material}
                </Badge>
              </div>
              <DialogDescription className="text-base text-foreground/80 text-left">
                {product.description}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-6">
              <p className="text-4xl font-bold text-primary mb-6">
                ${product.price.toLocaleString()}
              </p>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
