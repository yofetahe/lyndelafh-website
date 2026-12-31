import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import LivingRoom3 from '../assets/LivingRoom3.jpeg';
import Kitchen from '../assets/Kitchen.jpeg';
import BedRoomA from '../assets/SharedRoomA.jpeg';
import BedRoomB from '../assets/BedRoomB.png';
import BedRoomC from '../assets/BedRoomC.png';
import BedRoomD from '../assets/BedRoomD.png';
import BedRoomDCoffeeTable from '../assets/BedRoomDCoffeeTable.jpg';
import Bathroom from '../assets/Bathroom.jpeg';
import Front2 from '../assets/Front2.jpeg';

const images = [
  { src: LivingRoom3, alt: 'Lyndel Adult Family Home living room in Lynnwood WA', span: 'lg:col-span-2 lg:row-span-2' },
  { src: Kitchen, alt: 'Modern, clean, and accessible kitchen area for residents at Lyndel Adult Family Home', span: '' },
  { src: BedRoomA, alt: 'Shared bedroom with large window and comfortable layout at Lyndel senior care', span: '' },
  { src: BedRoomB, alt: 'Private resident bedroom with large window and comfortable layout at Lyndel senior care', span: '' },
  { src: BedRoomC, alt: 'Cozy, fully furnished private room for senior residents in Lynnwood WA', span: '' },
  { src: BedRoomD, alt: 'Bright and accessible assisted living bedroom interior at Lyndel AFH', span: '' },
  { src: BedRoomDCoffeeTable, alt: 'In-room seating and wooden coffee table setup in a resident bedroom', span: '' },
  { src: Bathroom, alt: 'Safe and accessible resident bathroom with safety handrails and roll-in features', span: '' },
  { src: Front2, alt: 'Main entrance and wheelchair-accessible front walkway of Lyndel Adult Family Home', span: '' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <section id="gallery" className="bg-sage-50 py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-cream-600">
            Gallery
          </span>
          <h2 className="reveal mt-4 font-serif text-4xl font-semibold leading-tight text-sage-900 text-balance sm:text-5xl">
            Take a look around
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-sage-700">
            A glimpse of the warm spaces and peaceful surroundings our residents
            enjoy every day.
          </p>
        </div>

        <div className="reveal mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg ${img.span}`}
              aria-label={`View image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-sage-950/0 transition-colors duration-300 group-hover:bg-sage-950/20" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-sage-950/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream-50 transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 transition-colors hover:bg-white/20 sm:left-8"
            aria-label="Previous"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 transition-colors hover:bg-white/20 sm:right-8"
            aria-label="Next"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      )}
    </section>
  );
}
