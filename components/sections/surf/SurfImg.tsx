import Image from "next/image";
import { cn } from "@/lib/cn";

const BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=";

type SurfImgProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  objectPosition?: string;
  /** Skip /_next/image — use for pre-optimized LCP assets (e.g. hero.webp) */
  unoptimized?: boolean;
};

export function SurfImg({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
  quality = 65,
  objectPosition = "center",
  unoptimized = false,
}: SurfImgProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      quality={quality}
      unoptimized={unoptimized}
      // Blur placeholder delays LCP — skip on priority images
      {...(priority
        ? {}
        : { placeholder: "blur" as const, blurDataURL: BLUR })}
      className={cn("object-cover", className)}
      style={{ objectPosition }}
    />
  );
}
