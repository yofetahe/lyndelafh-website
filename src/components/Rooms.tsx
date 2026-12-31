import { Check } from 'lucide-react';
import BedRoomB from '../assets/BedRoomB.png';
import BedRoomC from '../assets/BedRoomC.png';
import BedRoomD from '../assets/BedRoomD.png';
import BedRoomA from '../assets/SharedRoomA.jpeg';
import { AvailabilityBadge } from './Rooms.AvailabilityBadge';

const rooms = [
  {
    name: 'Private Room B – Spacious Closet',
    image: BedRoomB,
    desc: 'A generously sized private room exceeding minimum room-size requirements, featuring a larger closet for convenient storage. Enjoy natural morning sunlight, easy access to a wider corridor, and a window overlooking the parking area and public walkway.',
    features: ['Private bedroom', 'Larger personal closet', 'Spacious room layout', 'Wider corridor access', 'Natural morning sunlight'],
    featured: false,
    availability: "available",
  },
  {
    name: 'Private Room C – Bright and Comfortable',
    image: BedRoomC,
    desc: 'A spacious private bedroom exceeding minimum room-size requirements, offering comfortable living space and natural morning sunlight. Located along a wider corridor, with a window facing the parking area and public walkway.',
    features: ['Private bedroom', 'Spacious room layout', 'Natural morning sunlight', 'Large window', 'Wider corridor access'],
    featured: false,
    availability: "occupied",
  },
  {
    name: 'Private Room D – Spacious and Peaceful',
    image: BedRoomD,
    desc: 'Enjoy a comfortable private bedroom with generous space beyond minimum room-size requirements. The room receives morning sunlight and is conveniently located along a wider corridor, with a window overlooking the parking area and public walkway.',
    features: ['Private bedroom', 'Spacious room layout', 'Natural morning sunlight', 'Wider corridor access', 'Window overlooking the outdoor area'],
    featured: false,
    availability: "available",
  },
  {
    name: 'Companion Room A – Shared Comfort',
    image: BedRoomA,
    desc: 'A welcoming shared bedroom with two comfortable single beds and a pleasant view of the backyard green area. A privacy partition will be installed between the beds to provide each resident with greater personal space and privacy.',
    features: ['Shared bedroom', 'Two comfortable single beds', 'Backyard green area view', 'Privacy partition planned', 'Comfortable shared living space'],
    featured: false,
    availability: "pending",
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-cream-600">
            Accommodations
          </span>
          <h2 className="reveal mt-4 font-serif text-4xl font-semibold leading-tight text-sage-900 text-balance sm:text-5xl">
            A room to call your own
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-sage-700">
            Residents are encouraged to bring personal items, photos, and
            favorite furniture to make their space truly theirs.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-4">
          {rooms.map((room, i) => (
            <div
              key={room.name}
              className={`reveal group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                room.featured ? 'ring-2 ring-cream-500 lg:scale-[1.03]' : ''
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {room.featured && (
                  <span className="absolute left-4 top-4 rounded-full bg-cream-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-md">
                    Most Loved
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-2xl font-semibold text-sage-900">{room.name}</h3>
                <AvailabilityBadge status={room.availability} />
                <p className="mt-2 text-sm leading-relaxed text-sage-600">{room.desc}</p>

                <ul className="mt-5 space-y-2.5">
                  {room.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-sage-700">
                      <Check className="h-4 w-4 flex-shrink-0 text-sage-500" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>

                {room.availability != "occupied" && <a
                  href="#contact"
                  className="mt-7 inline-flex items-center justify-center rounded-full border border-sage-200 px-5 py-2.5 text-sm font-semibold text-sage-700 transition-colors hover:bg-sage-600 hover:text-cream-50"
                >
                  Inquire About Availability
                </a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
