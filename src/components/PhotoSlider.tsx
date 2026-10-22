import OptimizedImage from "./OptimizedImage";
import { useRef, useState } from "react";
import type { Photo } from "../data/photos";

export default function PhotoSlider({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const touch = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const wheel = useRef({ delta: 0, lastEvent: 0, switched: false });
  if (!photos.length) return <p>Er zijn nog geen foto’s beschikbaar.</p>;
  const current = index % photos.length;
  const photo = photos[current];
  const move = (direction: number) => setIndex((value) =>
    (value + direction + photos.length) % photos.length);

  return (
    <section
      className="photo-slider"
      aria-label="Fotoslider"
      aria-roledescription="carrousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="photo-slider-frame"
        onMouseDown={(event) => {
          if (event.button === 0) drag.current = { x: event.clientX, y: event.clientY };
        }}
        onMouseLeave={() => { drag.current = null; }}
        onMouseUp={(event) => {
          if (drag.current) {
            const dx = event.clientX - drag.current.x;
            const dy = event.clientY - drag.current.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }
          drag.current = null;
        }}
        onWheel={(event) => {
          if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
          const now = Date.now();
          if (now - wheel.current.lastEvent > 180) {
            wheel.current.delta = 0;
            wheel.current.switched = false;
          }
          wheel.current.lastEvent = now;
          const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? event.currentTarget.clientWidth : 1;
          wheel.current.delta += event.deltaX * unit;
          if (!wheel.current.switched && Math.abs(wheel.current.delta) >= 50) {
            move(wheel.current.delta > 0 ? 1 : -1);
            wheel.current.switched = true;
          }
        }}
        onTouchStart={(event) => {
          const point = event.touches[0];
          touch.current = point && event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchMove={(event) => {
          if (event.touches.length !== 1) touch.current = null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={(event) => {
          const point = event.changedTouches[0];
          if (touch.current && point && event.touches.length === 0) {
            const dx = point.clientX - touch.current.x;
            const dy = point.clientY - touch.current.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }
          touch.current = null;
        }}
      >
        {failed.has(photo.src) ? (
          <p className="photo-slider-error">Deze foto kon niet worden geladen. Je kunt verder bladeren.</p>
        ) : (
          <OptimizedImage loading="eager" fetchPriority="high" sizes="(max-width: 1200px) 100vw, 1152px" key={photo.src} src={photo.src} alt={photo.alt} draggable={false}
            onError={() => setFailed((previous) => new Set([...previous, photo.src]))}
          />
        )}
      </div>
      <div className="photo-slider-toolbar">
        <button type="button" onClick={() => move(-1)} disabled={photos.length < 2}
          aria-label="Vorige foto">← <span>Vorige</span></button>
        <p role="status" aria-live="polite" aria-atomic="true">Foto {current + 1} van {photos.length}</p>
        <button type="button" onClick={() => move(1)} disabled={photos.length < 2}
          aria-label="Volgende foto"><span>Volgende</span> →</button>
      </div>
      <p className="photo-slider-caption">{photo.alt}</p>
    </section>
  );
}
