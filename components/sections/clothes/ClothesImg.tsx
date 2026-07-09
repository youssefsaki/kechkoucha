import Image from "next/image";
import { cn } from "@/lib/cn";

type ClothesImgProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
};

export function ClothesImg({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
  objectPosition = "center",
}: ClothesImgProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      unoptimized
      className={cn("object-cover", className)}
      style={{ objectPosition }}
    />
  );
}
