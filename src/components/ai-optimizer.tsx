"use client";

import { useState } from 'react';
import Image from 'next/image';
import { handleOptimizeImage } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, UploadCloud, Loader2, AlertCircle } from 'lucide-react';

export default function AiOptimizer() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [optimizedImage, setOptimizedImage] = useState<string | null>(null);
  const [connectionSpeed, setConnectionSpeed] = useState<'low' | 'medium' | 'high'>('medium');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOptimizedImage(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!originalImage) {
      toast({
        title: "Error",
        description: "Please upload an image first.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setOptimizedImage(null);

    const result = await handleOptimizeImage({
      photoDataUri: originalImage,
      connectionSpeed: connectionSpeed,
    });

    setIsLoading(false);
    if (result.error) {
      toast({
        title: "Optimization Failed",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.data) {
      setOptimizedImage(result.data.optimizedPhotoDataUri);
      toast({
        title: "Success!",
        description: "Your image has been optimized.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Alert>
        <Lightbulb className="h-4 w-4" />
        <AlertTitle>How it works</AlertTitle>
        <AlertDescription>
          Upload an image and select a connection speed. Our AI will optimize the image to ensure fast loading times without sacrificing quality, tailored to your connection.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="image-upload" className="font-semibold">1. Upload your Image</Label>
          <div className="flex items-center justify-center w-full">
            <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-muted-foreground">PNG, JPG or GIF</p>
              </div>
              <Input id="image-upload" type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="connection-speed" className="font-semibold">2. Select Connection Speed</Label>
          <Select value={connectionSpeed} onValueChange={(v) => setConnectionSpeed(v as any)}>
            <SelectTrigger id="connection-speed">
              <SelectValue placeholder="Select speed" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <Button onClick={handleSubmit} disabled={isLoading || !originalImage} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {isLoading ? 'Optimizing...' : 'Optimize Image'}
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="space-y-2">
          <h3 className="font-semibold text-center text-lg">Original Image</h3>
          <div className="aspect-square w-full rounded-lg border bg-muted/30 flex items-center justify-center">
            {originalImage ? (
              <Image src={originalImage} alt="Original" width={400} height={400} className="object-contain rounded-lg max-h-full" />
            ) : <p className="text-muted-foreground">Upload an image to begin</p>}
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-center text-lg">Optimized Image</h3>
          <div className="aspect-square w-full rounded-lg border bg-muted/30 flex items-center justify-center">
            {isLoading && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
            {!isLoading && optimizedImage && (
              <Image src={optimizedImage} alt="Optimized" width={400} height={400} className="object-contain rounded-lg max-h-full" />
            )}
            {!isLoading && !optimizedImage && <p className="text-muted-foreground">Result will appear here</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
