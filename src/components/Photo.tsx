import { useState } from "react";
import type { Shot } from "@/data/catalog";

/**
 * A photo from /public/fotos. Until the file is there, the slot stays empty: a plain field of
 * colour the size of the photo (warm grey by default; sections pass their own through className).
 * The file that belongs in it is on data-foto, and in the README's list.
 */
export default function Photo({
  shot,
  className = "",
  fill = false,
  eager = false,
  alt = "",
}: {
  shot: Shot;
  className?: string;
  /** fill the parent instead of keeping its own proportion */
  fill?: boolean;
  eager?: boolean;
  alt?: string;
}) {
  const [missing, setMissing] = useState(false);
  return (
    <div
      className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden bg-taupe ${className}`}
      style={fill ? undefined : { aspectRatio: shot.ratio }}
      data-foto={shot.file}
    >
      {!missing && (
        <img
          src={`/fotos/${shot.file}`}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setMissing(true)}
          className="absolute inset-0 h-full w-full object-cover object-[50%_12%]"
          draggable={false}
        />
      )}
    </div>
  );
}
