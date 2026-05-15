import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface RoomSectionProps {
  key?: React.Key;
  title: string;
  subtitle: string | React.ReactNode;
  description: string;
  mainImage: string;
  thumbnails: string[];
  details: {
    specs: string;
    installations: string[];
    linen: string[];
    amenities: string[];
    breakfast: string;
    checkIn: string;
    checkOut: string;
  };
  onOpenBooking: () => void;
}

const RoomSection = ({
  title,
  mainImage,
  thumbnails,
  subtitle,
  description,
  details,
  onOpenBooking,
}: RoomSectionProps) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allImages = [mainImage, ...thumbnails.map(t => t.replace('&w=400', '&w=2000'))];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % allImages.length);
    }, 12000);
    return () => clearInterval(timer);
  }, [allImages.length]);

  return (
    <div className="flex flex-col w-full mx-auto px-6 lg:px-[225px]">
      {/* Full width header image slideshow */}
      <div className="w-full relative overflow-hidden mb-[10px] h-[480px] md:h-[72vh] max-h-[90vh] bg-fiore-bg">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlideIndex}
            src={allImages[currentSlideIndex]}
            alt={`${title} slide ${currentSlideIndex + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 4, ease: "easeInOut" },
              scale: { duration: 15, ease: "easeOut" },
            }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>

      {/* Content split */}
      <div className="w-full flex flex-col lg:flex-row gap-[20px]">
        {/* Left Side: Thumbnails */}
        <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-4 gap-2">
            {thumbnails.map((thumb, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                className="aspect-square relative overflow-hidden will-change-transform will-change-opacity cursor-pointer group"
                onClick={() => setLightboxIndex(index + 1)}
              >
                <img
                  src={thumb}
                  alt={`${title} detail ${index + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="w-full lg:w-1/2 flex flex-col font-serif font-thin">
          <h2 className="text-3xl md:text-4xl text-fiore-green uppercase tracking-widest mb-2">
            {title}
          </h2>
          <h3 className="text-sm tracking-widest uppercase text-fiore-muted mb-6 font-sans">
            {subtitle}
          </h3>

          <p className="text-fiore-text font-light leading-relaxed mb-8">
            {description}
          </p>

          <div className="flex flex-col text-sm border-t border-fiore-green/30 pt-6">
            <h4 className="font-bold tracking-wider uppercase mb-1">
              {details.specs.split("/")[0]}
            </h4>
            <p className="text-fiore-muted mb-6">
              {details.specs.split("/")[1]}
            </p>

            <h4 className="font-bold tracking-wider uppercase mb-3">
              Installations :
            </h4>
            <ul className="list-disc pl-5 mb-6 text-fiore-muted space-y-1 font-sans text-sm font-light leading-relaxed">
              {details.installations.map((inst, i) => (
                <li key={i}>{inst}</li>
              ))}
              <li>
                Linen of your choice:
                <ul className="list-[circle] pl-5 mt-1 space-y-1">
                  {details.linen.map((lin, i) => (
                    <li key={i}>{lin}</li>
                  ))}
                </ul>
              </li>
            </ul>

            <h4 className="font-bold tracking-wider uppercase mb-3 border-t border-fiore-green/30 pt-6">
              Amenities :
            </h4>
            <ul className="list-disc pl-5 mb-6 text-fiore-muted space-y-1 font-sans text-sm font-light leading-relaxed">
              {details.amenities.map((amenity, i) => (
                <li key={i}>{amenity}</li>
              ))}
            </ul>
            <p className="text-xs text-fiore-muted italic mb-6">
              Just like at a boutique hotel, some Maison Fiore products are
              available to purchase.
            </p>

            <div className="border-t border-fiore-green/30 pt-6 text-xs text-fiore-muted uppercase tracking-wider space-y-1">
              <p>{details.breakfast}</p>
              <p>
                <span className="font-bold">Check-In:</span> {details.checkIn}
              </p>
              <p>
                <span className="font-bold">Check-Out:</span> {details.checkOut}
              </p>
            </div>

            <a
              href="#"
              className="mt-8 text-xs italic text-fiore-green transition-all hover-underline-animation"
            >
              READ THE GENERAL CONDITIONS OF SALES
            </a>
            
            <button
              onClick={onOpenBooking}
              className="mt-8 inline-block bg-[#7a875a] text-white text-center text-sm font-bold tracking-[0.2em] px-8 py-4 hover:bg-fiore-green transition-colors w-fit uppercase"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white hover:opacity-75 transition-colors z-50"
            >
              <X size={32} />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! - 1 + allImages.length) % allImages.length);
              }}
              className="absolute left-4 md:left-8 text-white hover:opacity-75 transition-colors z-50 p-2"
            >
              <ChevronLeft size={48} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! + 1) % allImages.length);
              }}
              className="absolute right-4 md:right-8 text-white hover:opacity-75 transition-colors z-50 p-2"
            >
              <ChevronRight size={48} />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
              src={allImages[lightboxIndex]}
              alt={`Lightbox views ${lightboxIndex + 1}`}
              className="max-h-[90vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Accommodation({ onOpenBooking }: { onOpenBooking: () => void }) {
  const rooms = [
    {
      title: "Garden Room 1",
      subtitle: <>From <strong className="font-bold font-sans">R1250</strong> inc. full breakfast - juice, fresh fruit and yogurt, hot breakfast and beverage</>,
      description:
        "The Garden Room is fitted with a modern, queen size bed, with bedside tables and lamps and ample closet space. The modern, en-suite bathroom is fitted with a bath, large shower, twin basins and a toilet.",
      mainImage:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000",
      thumbnails: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=400",
      ],
      details: {
        specs: "3 ROOMS, VIEW OF THE POOL AND THE GARDEN / SURFACE: 36 m2",
        installations: [
          "Double bed (160x200) or two single beds (80x200)",
          "Heating/air conditioning",
          "15 m2 bathroom with his and hers sinks and an integrated shower tub",
          "Lime washed stone walls",
          "Oak beam",
        ],
        linen: [
          "Normandy washed linen (160 gr/m2), airy, soft and comfortable to the touch",
          "Long fiber cotton percale (120 threads/cm2): softness, freshness and lightness",
          "Synthetic or feather pillows (your choice)",
          '"Couleur Chanvre" hemp kimono, 240 gr/m², long fibers.',
        ],
        amenities: [
          "Bathroom Products by Muzzũ (organic, containing more than 89% ingredients of natural origin)",
          "Nespresso compatible coffee machine",
          "Kodama Paris tea selection box: green tea, white tea, black tea (Earl Grey)",
          "Hair dryer",
        ],
        breakfast: "BREAKFAST IS INCLUDED IN THE GUESTROOM FORMULA.",
        checkIn: "4 P.M",
        checkOut: "10 A.M",
      },
    },
  ];

  return (
    <div className="pt-20 pb-[48px] bg-white">
      <div className="mx-auto px-6 lg:px-[225px] text-left mb-20">
        <h1 className="text-4xl md:text-5xl font-serif font-thin text-fiore-green uppercase tracking-widest mb-6">
          Comfort With Character
        </h1>
        <p className="text-fiore-text font-light leading-relaxed max-w-4xl font-sans">
          Welcome to Fiore Guest Accommodation — a charming 1930s property where heritage meets contemporary style. Our individually decorated suites and cottages blend antique furnishings with modern comforts, including free high-speed Wi-Fi and quality amenities. The Fiore restaurant serves breakfast, lunch, afternoon tea and wood-fired pizzas daily in a tranquil garden setting, paired with exceptional East African coffee. A warm welcome, outstanding hospitality and careful attention to detail await every guest.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {rooms.map((room, i) => (
          <RoomSection key={i} {...room} onOpenBooking={onOpenBooking} />
        ))}
      </div>
    </div>
  );
}
