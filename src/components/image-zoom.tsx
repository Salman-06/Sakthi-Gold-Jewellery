"use client";

import Image from 'next/image';
import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

type ImageZoomProps = {
  src: string;
  alt: string;
  aiHint: string;
};

export default function ImageZoom({ src, alt, aiHint }: ImageZoomProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full overflow-hidden rounded-lg border cursor-zoom-in"
      onMouseEnter={() => setIsZoomed(true)}
      onMouseLeave={() => setIsZoomed(false)}
      onMouseMove={handleMouseMove}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className={cn(
          "object-cover transition-opacity duration-300",
          isZoomed ? "opacity-0" : "opacity-100"
        )}
        data-ai-hint={aiHint}
      />
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-300 bg-cover bg-no-repeat",
          isZoomed ? "opacity-100" : "opacity-0"
        )}
        style={{
          backgroundImage: `url(${src})`,
          backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
          backgroundSize: '200%',
        }}
      />
    </div>
  );
}
