import { useState } from "react";
import { ImageIcon } from "lucide-react";

// Product / editorial image with a graceful fallback for missing images.
// Product images flagged unverified render a small badge in the corner.
interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  verified?: boolean;
  loading?: "lazy" | "eager";
}

export function ProductImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  verified = true,
  loading = "lazy",
}: ProductImageProps) {
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-ivory-100 ${className}`}>
      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-charcoal-400">
          <ImageIcon className="h-8 w-8" />
          <span className="text-xs">Image unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {!verified && (
        <span className="absolute bottom-2 left-2 rounded-sm bg-ivory-50/90 px-1.5 py-0.5 text-[10px] uppercase tracking-wide2 text-charcoal-500">
          Unverified
        </span>
      )}
    </div>
  );
}
