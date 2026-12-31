"use client";

import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent, type UIEvent } from "react";

const ARROW_CLASS = "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-paper/95 text-oxblood-dark shadow-sm transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood disabled:opacity-50 motion-reduce:transition-none";

export default function ProductGallery({ photos, sizes, square = false }: {
  photos: readonly { src: string; alt: string; unoptimized?: boolean; deferred?: boolean; afterHero?: boolean; blurDataURL?: string; contain?: boolean; backgroundColor?: string; zoomSize?: { width: number; height: number } }[];
  sizes: string;
  square?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const zoomDialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef(0);
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  function openZoom() {
    setZoomed(false);
    zoomDialog.current?.showModal();
  }

  const [heroReady, setHeroReady] = useState(false);
  const [browsing, setBrowsing] = useState(false);

  function showPhoto(index: number) {
    const viewport = track.current;
    if (!viewport || index < 0 || index >= photos.length) return;
    if (index > 0) setBrowsing(true);
    viewport.scrollTo({ left: viewport.clientWidth * index });
  }

  function updateActive(event: UIEvent<HTMLDivElement>) {
    const { scrollLeft, clientWidth } = event.currentTarget;
    if (!clientWidth) return;
    if (scrollLeft > 0) setBrowsing(true);
    const index = Math.round(scrollLeft / clientWidth);
    setActive(Math.min(photos.length - 1, Math.max(0, index)));
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showPhoto(active + (event.key === "ArrowRight" ? 1 : -1));
  }

  function finishSwipe(event: TouchEvent<HTMLDivElement>) {
    const { scrollLeft, clientWidth } = event.currentTarget;
    const distance = scrollLeft - touchStart.current;
    if (!clientWidth || Math.abs(distance) < 1) return;
    const start = Math.round(touchStart.current / clientWidth);
    const step = Math.abs(distance) >= Math.min(56, clientWidth * 0.15) ? Math.sign(distance) : 0;
    const next = Math.min(photos.length - 1, Math.max(0, start + step));
    showPhoto(next);
  }

  const currentPhoto = photos[active];
  const zoomSize = currentPhoto?.zoomSize;
  const zoomLabel = currentPhoto?.contain ? "შემადგენლობის გადიდება" : "ფოტოს გადიდება";
  return (
    <section aria-label="პროდუქტის ფოტოები" className="relative min-w-0">
      <div
        ref={track}
        role="group"
        aria-label="ფოტოების გადასართავად გამოიყენე მარცხენა და მარჯვენა ისრები"
        tabIndex={0}
        onScroll={updateActive}
        onKeyDown={handleKeys}
        onTouchStart={(event) => { touchStart.current = event.currentTarget.scrollLeft; }}
        onTouchEnd={finishSwipe}
        className={`${square ? "rounded-[1.75rem]" : "lg:rounded-[1.5rem]"} flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-oxblood motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden`}
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            aria-hidden={index !== active}
            style={photo.backgroundColor ? { backgroundColor: photo.backgroundColor } : undefined}
            className={`relative w-full shrink-0 snap-start snap-always bg-surface ${square ? "aspect-square" : "aspect-[1122/1402]"}`}
          >
            {(index === 0 || browsing || (!photo.deferred && (!photo.afterHero || heroReady))) && (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : photo.afterHero && !browsing ? "low" : undefined}
                placeholder={photo.blurDataURL ? "blur" : "empty"}
                blurDataURL={photo.blurDataURL}
                onLoad={index === 0 && photos.some(p => p.afterHero) ? () => setHeroReady(true) : undefined}
                onError={index === 0 ? () => setHeroReady(true) : undefined}
                loading={photo.deferred ? "eager" : undefined}
                unoptimized={photo.unoptimized}
                quality={index === 0 ? undefined : 94}
                sizes={sizes}
                draggable={false}
                className={square && !photo.contain ? "object-cover" : "object-contain"}
              />
            )}
            {photo.zoomSize && (
              <button
                type="button"
                tabIndex={index === active ? 0 : -1}
                aria-label={photo.contain ? "შემადგენლობის გადიდება" : `ფოტო ${index + 1} — გადიდება`}
                onClick={openZoom}
                className="absolute inset-0 cursor-zoom-in rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-oxblood"
              />
            )}
          </div>
        ))}
      </div>

      <button type="button" aria-label="წინა ფოტო" disabled={active === 0} onClick={() => showPhoto(active - 1)} className={`${ARROW_CLASS} left-3 sm:left-4`}>
        <ChevronLeft aria-hidden size={19} strokeWidth={1.6} />
      </button>
      <div className="flex justify-center pt-1">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`ფოტო ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => showPhoto(index)}
            className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-oxblood/30 transition-[width,background-color] group-hover:bg-oxblood group-aria-[current=true]:w-5 group-aria-[current=true]:bg-oxblood-dark motion-reduce:transition-none" />
          </button>
        ))}
      </div>
      <button type="button" aria-label="შემდეგი ფოტო" disabled={active === photos.length - 1} onClick={() => showPhoto(active + 1)} className={`${ARROW_CLASS} right-3 sm:right-4`}>
        <ChevronRight aria-hidden size={19} strokeWidth={1.6} />
      </button>
      {zoomSize && (
        <>
          <div className="text-center">
            <button type="button" onClick={openZoom} className="inline-flex items-center gap-1.5 rounded text-sm text-oxblood underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood"><ZoomIn aria-hidden size={16} />{zoomLabel}</button>
          </div>
          <dialog ref={zoomDialog} aria-label="პროდუქტის გადიდებული ფოტო" className="m-auto max-h-[94dvh] w-[96vw] max-w-4xl overflow-hidden rounded-xl bg-paper p-0 backdrop:bg-black/60">
            <div className="flex items-center justify-between gap-2 border-b border-hairline bg-paper p-3">
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)} className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-sm text-oxblood">
                {zoomed ? <ZoomOut aria-hidden size={18} /> : <ZoomIn aria-hidden size={18} />}
                {zoomed ? "შემცირება" : "გადიდება"}
              </button>
              <button type="button" onClick={() => zoomDialog.current?.close()} className="rounded-full border border-hairline px-4 py-2 text-sm text-oxblood">დახურვა</button>
            </div>
            <div className="max-h-[calc(94dvh-64px)] overflow-auto overscroll-contain">
              <Image src={currentPhoto.src} alt={currentPhoto.alt} width={zoomSize.width} height={zoomSize.height} unoptimized style={zoomed ? { width: zoomSize.width, maxWidth: "none" } : undefined} className={`block h-auto w-full ${currentPhoto.contain ? "min-w-[600px]" : ""}`} />
            </div>
          </dialog>
        </>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">ფოტო {active + 1} / {photos.length}</p>
    </section>
  );
}
