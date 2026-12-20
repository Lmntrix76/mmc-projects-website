import { useCallback, useEffect, useState } from "react";

export type LightboxImage = { src: string; alt: string; caption?: string };

export function useLightbox() {
  const [images, setImages] = useState<LightboxImage[] | null>(null);
  const [idx, setIdx] = useState(0);

  const open = useCallback((imgs: LightboxImage[], startIdx = 0) => {
    setImages(imgs);
    setIdx(startIdx);
  }, []);

  const close = useCallback(() => setImages(null), []);

  return { images, idx, setIdx, open, close };
}

export function Lightbox({
  images,
  idx,
  setIdx,
  close,
}: {
  images: LightboxImage[] | null;
  idx: number;
  setIdx: (n: number) => void;
  close: () => void;
}) {
  useEffect(() => {
    if (!images) return;
    const prev = () => setIdx((idx - 1 + images.length) % images.length);
    const next = () => setIdx((idx + 1) % images.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [images, idx, setIdx, close]);

  if (!images) return null;
  const img = images[idx];
  const prev = () => setIdx((idx - 1 + images.length) % images.length);
  const next = () => setIdx((idx + 1) % images.length);

  return (
    <div
      className="fixed inset-0 z-[90] bg-navy-deep/95 backdrop-blur-sm grid place-items-center p-4 sm:p-8"
      style={{ animation: "fade-in 0.25s ease-out" }}
      onClick={close}
    >
      <button
        onClick={(e) => { e.stopPropagation(); close(); }}
        aria-label="Close"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 grid place-items-center bg-orange text-navy-deep chevron-clip-r font-bold"
      >
        ✕
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center bg-concrete/10 hover:bg-orange text-concrete hover:text-navy-deep transition-colors chevron-clip"
      >
        ‹
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center bg-concrete/10 hover:bg-orange text-concrete hover:text-navy-deep transition-colors chevron-clip-r"
      >
        ›
      </button>

      <figure className="max-w-6xl max-h-[85vh] flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
        <img
          src={img.src}
          alt={img.alt}
          className="max-h-[78vh] w-auto object-contain"
          style={{ animation: "scale-in 0.3s ease-out" }}
        />
        <figcaption className="text-concrete/80 text-sm text-center">
          {img.caption ?? img.alt}
          <span className="ml-3 text-orange/80 font-mono">{idx + 1} / {images.length}</span>
        </figcaption>
      </figure>
    </div>
  );
}
