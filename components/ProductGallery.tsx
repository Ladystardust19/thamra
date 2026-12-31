"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type TouchEvent, type UIEvent } from "react";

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
  const [zoomSession, setZoomSession] = useState(0);

  function openZoom() {
    setZoomSession(session => session + 1);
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
        <dialog ref={zoomDialog} aria-label="პროდუქტის გადიდებული ფოტო" className="m-auto h-[94dvh] max-h-[94dvh] w-[96vw] max-w-4xl overflow-hidden rounded-xl bg-paper p-0 backdrop:bg-black/60 open:flex open:flex-col">
          <div className="flex shrink-0 justify-end border-b border-hairline bg-paper p-3">
            <button type="button" onClick={() => zoomDialog.current?.close()} className="rounded-full border border-hairline px-4 py-2 text-sm text-oxblood">დახურვა</button>
          </div>
          <ZoomSurface key={currentPhoto.src + ":" + zoomSession} src={currentPhoto.src} alt={currentPhoto.alt} width={zoomSize.width} height={zoomSize.height} />
        </dialog>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">ფოტო {active + 1} / {photos.length}</p>
    </section>
  );
}


type Point = { x: number; y: number };
type View = Point & { scale: number };
type Gesture =
  | { kind: "pan"; point: Point; view: View }
  | { kind: "pinch"; midpoint: Point; distance: number; view: View };

const INITIAL_VIEW: View = { x: 0, y: 0, scale: 1 };
const MAX_ZOOM = 5;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

function ZoomSurface({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const surface = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<Gesture | null>(null);
  const previousTap = useRef<{ point: Point; time: number } | null>(null);
  const down = useRef<{ point: Point; moved: boolean; multiple: boolean } | null>(null);
  const viewRef = useRef<View>(INITIAL_VIEW);
  const [view, setView] = useState<View>(INITIAL_VIEW);

  // Keep the image within the viewport while panning, with no empty edge
  // exposed beyond the naturally contained image.
  const applyView = useCallback((next: View) => {
    const area = surface.current;
    const picture = image.current;
    const scale = clamp(next.scale, 1, MAX_ZOOM);
    const maxX = area && picture ? Math.max(0, (picture.offsetWidth * scale - area.clientWidth) / 2) : 0;
    const maxY = area && picture ? Math.max(0, (picture.offsetHeight * scale - area.clientHeight) / 2) : 0;
    const result = { scale, x: clamp(next.x, -maxX, maxX), y: clamp(next.y, -maxY, maxY) };
    viewRef.current = result;
    setView(result);
  }, []);

  const localPoint = useCallback((clientX: number, clientY: number): Point => {
    const bounds = surface.current?.getBoundingClientRect();
    return bounds
      ? { x: clientX - bounds.left - bounds.width / 2, y: clientY - bounds.top - bounds.height / 2 }
      : { x: 0, y: 0 };
  }, []);

  const zoomAt = useCallback((scale: number, point: Point) => {
    const base = viewRef.current;
    const nextScale = clamp(scale, 1, MAX_ZOOM);
    const ratio = nextScale / base.scale;
    applyView({ scale: nextScale, x: point.x - (point.x - base.x) * ratio, y: point.y - (point.y - base.y) * ratio });
  }, [applyView]);

  function beginGesture() {
    const [first, second] = Array.from(pointers.current.values());
    const base = viewRef.current;
    if (first && second) {
      gesture.current = { kind: "pinch", midpoint: midpoint(first, second), distance: Math.max(1, distance(first, second)), view: base };
    } else if (first) {
      gesture.current = { kind: "pan", point: first, view: base };
    } else {
      gesture.current = null;
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const point = localPoint(event.clientX, event.clientY);
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, point);
    if (pointers.current.size === 1) {
      down.current = { point, moved: false, multiple: false };
    } else {
      if (down.current) down.current.multiple = true;
      previousTap.current = null;
    }
    beginGesture();
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = localPoint(event.clientX, event.clientY);
    pointers.current.set(event.pointerId, point);
    if (down.current && distance(down.current.point, point) > 8) down.current.moved = true;
    const base = gesture.current;
    if (!base) return;
    const [first, second] = Array.from(pointers.current.values());
    if (base.kind === "pinch" && first && second) {
      const center = midpoint(first, second);
      const scale = clamp(base.view.scale * distance(first, second) / base.distance, 1, MAX_ZOOM);
      const ratio = scale / base.view.scale;
      applyView({
        scale,
        x: center.x - (base.midpoint.x - base.view.x) * ratio,
        y: center.y - (base.midpoint.y - base.view.y) * ratio,
      });
    } else if (base.kind === "pan" && first) {
      applyView({ scale: base.view.scale, x: base.view.x + first.x - base.point.x, y: base.view.y + first.y - base.point.y });
    }
  }

  function endPointer(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    if (!pointers.current.has(event.pointerId)) return;
    if (!cancelled && pointers.current.size === 1 && down.current && !down.current.moved && !down.current.multiple) {
      const point = localPoint(event.clientX, event.clientY);
      const time = performance.now();
      const last = previousTap.current;
      if (last && time - last.time < 330 && distance(last.point, point) < 32) {
        previousTap.current = null;
        zoomAt(viewRef.current.scale > 1.05 ? 1 : 2.5, point);
      } else {
        previousTap.current = { point, time };
      }
    } else {
      previousTap.current = null;
    }
    pointers.current.delete(event.pointerId);
    if (!pointers.current.size) down.current = null;
    beginGesture();
  }

  useEffect(() => {
    const area = surface.current;
    if (!area) return;
    // Trackpads (including pinch gestures delivered as wheel events) and mouse
    // wheels zoom the photo without changing the rest of the page.
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? area.clientHeight : 1);
      zoomAt(viewRef.current.scale * Math.exp(-delta * 0.0025), localPoint(event.clientX, event.clientY));
    };
    const resize = new ResizeObserver(() => applyView(viewRef.current));
    resize.observe(area);
    area.addEventListener("wheel", wheel, { passive: false });
    return () => {
      resize.disconnect();
      area.removeEventListener("wheel", wheel);
    };
  }, [applyView, localPoint, zoomAt]);

  function handleZoomKeys(event: KeyboardEvent<HTMLDivElement>) {
    const base = viewRef.current;
    const center = { x: 0, y: 0 };
    if (event.key === "+" || event.key === "=") zoomAt(base.scale * 1.25, center);
    else if (event.key === "-") zoomAt(base.scale / 1.25, center);
    else if (event.key === "0") applyView(INITIAL_VIEW);
    else if (event.key === "ArrowLeft") applyView({ ...base, x: base.x + 60 });
    else if (event.key === "ArrowRight") applyView({ ...base, x: base.x - 60 });
    else if (event.key === "ArrowUp") applyView({ ...base, y: base.y + 60 });
    else if (event.key === "ArrowDown") applyView({ ...base, y: base.y - 60 });
    else return;
    event.preventDefault();
  }

  return (
    <div
      ref={surface}
      data-zoom-surface
      tabIndex={0}
      role="group"
      aria-label="ფოტოს გადიდება ორი თითით ან კლავიატურით"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={event => endPointer(event)}
      onPointerCancel={event => endPointer(event, true)}
      onLostPointerCapture={event => endPointer(event, true)}
      onKeyDown={handleZoomKeys}
      className={`relative flex min-h-0 flex-1 touch-none select-none items-center justify-center overflow-hidden overscroll-contain bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood ${view.scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
    >
      <Image
        ref={image}
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized
        draggable={false}
        className="pointer-events-none block h-auto max-h-full w-auto max-w-full select-none object-contain"
        style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`, transformOrigin: "center" }}
      />
    </div>
  );
}
