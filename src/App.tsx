import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Menu, X, MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { motion, AnimatePresence } from "motion/react";
import Accommodation from "./pages/Accommodation";

function Header({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  type LinkItem = {
    name: string;
    href: string;
    subLinks?: { name: string; href: string }[];
  };
  const leftLinks: LinkItem[] = [
    { name: "About", href: "#" },
    { name: "Somerset West", href: "#" },
  ];

  const rightLinks: LinkItem[] = [
    {
      name: "Greyton",
      href: "/",
      subLinks: [
        { name: "Restaurant", href: "/#restaurant" },
        { name: "Menu", href: "/#menu" },
        { name: "Wedding Venue", href: "/#weddings" },
        { name: "Garden Centre", href: "/#garden" },
        { name: "Accommodation", href: "/accommodation" },
      ],
    },
    { name: "Contact Us", href: "/#contact" },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <>
      <header className="relative z-40 bg-fiore-bg shadow-xl shadow-black/30 border-b border-black/5">
        <div className="max-w-[1600px] mx-auto px-6 h-28 flex items-center justify-between relative">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
          >
            <Menu className="w-6 h-6 text-fiore-green" />
          </button>

          {/* Left Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 flex-1 justify-end pr-8 xl:pr-16">
            {leftLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[12px] xl:text-[13px] font-serif font-thin text-fiore-green tracking-widest uppercase hover-underline-animation-large transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Centered Logo */}
          <div className="flex flex-col items-center shrink-0 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <Link to="/" className="flex flex-col items-center">
              <img
                src="/images/logo_v2.png"
                alt="Fiore Logo"
                className="h-[38px] md:h-[45px] w-auto mb-1"
                referrerPolicy="no-referrer"
              />
              <span className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-fiore-muted">
                Greyton
              </span>
            </Link>
          </div>

          {/* Right Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 flex-1 justify-start pl-8 xl:pl-16">
            {rightLinks.map((link) =>
              link.subLinks ? (
                <div key={link.name} className="relative group">
                  <a
                    href={link.href}
                    className="text-[12px] xl:text-[13px] font-serif font-thin text-fiore-green tracking-widest uppercase hover-underline-animation-large transition-all py-8"
                  >
                    {link.name}
                  </a>
                  <div className="absolute top-[20px] left-1/2 -translate-x-1/2 pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="bg-fiore-bg shadow-xl shadow-black/30 border border-gray-100 min-w-[220px] py-3 flex flex-col">
                      {link.subLinks.map((subLink) => (
                        <a
                          key={subLink.name}
                          href={subLink.href}
                          className="px-6 py-3 text-[11px] xl:text-[12px] font-serif font-thin text-fiore-green tracking-widest uppercase hover:bg-black/5 transition-all whitespace-nowrap text-center flex justify-center"
                        >
                          <span className="hover-underline-animation">
                            {subLink.name}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[12px] xl:text-[13px] font-serif font-thin text-fiore-green tracking-widest uppercase hover-underline-animation-large transition-all"
                >
                  {link.name}
                </a>
              ),
            )}
            <button
              onClick={onOpenBooking}
              className="bg-[#7a875a] text-white px-5 py-2 text-[11px] xl:text-xs font-serif font-thin tracking-widest uppercase hover:bg-fiore-green transition-colors duration-300"
            >
              Book Now
            </button>
          </nav>

          {/* Mobile Book Button */}
          <button
            onClick={onOpenBooking}
            className="lg:hidden bg-[#7a875a] text-white px-4 py-2 text-[10px] font-semibold tracking-widest uppercase hover:bg-fiore-green transition-colors duration-300 z-10"
          >
            Book
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-fiore-bg z-50 shadow-2xl flex flex-col lg:hidden"
            >
              <div className="h-28 px-6 flex justify-end items-center">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-fiore-green" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-8 px-8 flex flex-col gap-8">
                {allLinks.map((link) => (
                  <div key={link.name} className="flex flex-col gap-[25px]">
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.subLinks) {
                          e.preventDefault();
                        } else {
                          setIsMenuOpen(false);
                        }
                      }}
                      className="text-sm font-serif font-thin text-fiore-green hover-underline-animation-large transition-all uppercase tracking-widest"
                    >
                      {link.name}
                    </a>
                    {link.subLinks && (
                      <div className="flex flex-col gap-4 pl-4 border-l border-fiore-green/20">
                        {link.subLinks.map((subLink) => (
                          <a
                            key={subLink.name}
                            href={subLink.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-[11px] font-serif font-thin text-fiore-muted hover:text-fiore-green transition-all uppercase tracking-widest"
                          >
                            {subLink.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

const HERO_IMAGES = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/6.jpg",
  "/images/7.jpg",
];

function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 8000); // Increased from 5s to 8s for a more relaxed pace
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[80vh] w-full px-4 md:px-[35px] bg-fiore-bg">
      <div className="relative w-full h-full overflow-hidden rounded-sm">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentIndex}
            src={HERO_IMAGES[currentIndex]}
            alt={`Fiore Garden and Restaurant view ${currentIndex + 1}`}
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

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        {/* Persistent Overlay Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 px-4">
          <div className="w-[508px] h-[340px] flex flex-col items-center justify-center font-serif font-thin text-white uppercase text-center drop-shadow-[0_15px_30px_rgba(0,0,0,1)] [text-shadow:0_4px_40px_rgba(0,0,0,1)] gap-1 md:gap-2 leading-none">
            <motion.span
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              className="whitespace-nowrap text-3xl md:text-4xl lg:text-[3.25rem] tracking-[0.15em] font-thin"
            >
              The Garden
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.7, ease: "easeOut" }}
              className="whitespace-nowrap text-4xl md:text-[3.2rem] lg:text-[4.6rem] tracking-[0.075em] font-thin"
            >
              Is the kitchen
            </motion.span>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-10">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === currentIndex
                  ? "bg-white w-8"
                  : "bg-white/50 w-2 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section className="py-32 px-6 text-center max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl md:text-4xl font-serif font-thin text-fiore-green mb-4 uppercase tracking-wide">
          Fiore Restaurant & Garden Centre
        </h2>
        <h3 className="text-xl md:text-2xl font-serif font-thin text-fiore-muted mb-6">
          More Than Just a Meal
        </h3>

        <div className="w-[calc(100vw-4rem)] relative left-1/2 -translate-x-1/2 h-px bg-fiore-green mb-6"></div>

        <div className="flex items-center justify-center gap-4 text-xs tracking-widest text-fiore-muted uppercase mb-12 flex-wrap">
          <span>Restaurant</span>
          <span>~</span>
          <span>Garden Centre</span>
          <span>~</span>
          <span>Accommodation</span>
          <span>~</span>
          <span>Wellness</span>
        </div>

        <p className="text-lg leading-relaxed text-fiore-text mb-12 font-light">
          Nestled in the heart of Greyton, Fiore Restaurant is your go-to
          destination for delicious food, memorable events, and so much more.
          Whether you’re a local or just passing through, Fiore offers a unique
          experience that goes beyond dining.
        </p>

        <button
          onClick={onOpenBooking}
          className="bg-[#7a875a] text-white px-8 py-3 text-sm font-serif font-thin tracking-widest uppercase hover:bg-fiore-green transition-colors duration-300"
        >
          Plan Your Visit
        </button>
      </motion.div>
    </section>
  );
}

interface ZoneProps {
  id?: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  reverse?: boolean;
  secondaryLinkText?: string;
  secondaryLinkHref?: string;
}

function ZoneSection({
  id,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  href = "#",
  reverse = false,
  secondaryLinkText,
  secondaryLinkHref,
}: ZoneProps) {
  return (
    <section
      id={id}
      className={`flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} w-full`}
    >
      <div className="w-full md:w-1/2 aspect-square relative overflow-hidden">
        <motion.img
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 w-full h-full object-cover will-change-transform will-change-opacity"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </div>
      <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-24 bg-white group cursor-default">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-md text-center md:text-left flex flex-col"
        >
          <h3 className="text-2xl font-serif font-thin text-fiore-green uppercase tracking-widest mb-3">
            {title}
          </h3>
          <p className="text-fiore-muted font-light leading-relaxed">
            {subtitle}
          </p>

          <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
            <div className="overflow-hidden">
              <div className="pt-6 pb-2 flex flex-wrap items-center justify-center md:justify-start gap-6">
                {href.startsWith('/') ? (
                  <Link
                    to={href}
                    className="inline-block text-fiore-green text-[11px] tracking-widest uppercase pb-1 hover-underline-animation"
                  >
                    Read More
                  </Link>
                ) : (
                  <a
                    href={href}
                    className="inline-block text-fiore-green text-[11px] tracking-widest uppercase pb-1 hover-underline-animation"
                  >
                    Read More
                  </a>
                )}
                {secondaryLinkText && secondaryLinkHref && (
                  secondaryLinkHref.startsWith('/') ? (
                    <Link
                      to={secondaryLinkHref}
                      className="inline-block text-fiore-green text-[11px] tracking-widest uppercase pb-1 hover-underline-animation"
                    >
                      {secondaryLinkText}
                    </Link>
                  ) : (
                    <a
                      href={secondaryLinkHref}
                      className="inline-block text-fiore-green text-[11px] tracking-widest uppercase pb-1 hover-underline-animation"
                    >
                      {secondaryLinkText}
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f7f6f2] pt-8 pb-4 text-fiore-green">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Top Section */}
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img
                src="/images/logo_v2.png"
                alt="Fiore Logo"
                className="h-[38px] md:h-[51px] w-auto"
                referrerPolicy="no-referrer"
              />
            </Link>
          </div>

          {/* Links */}
          <div className="flex flex-wrap md:flex-nowrap gap-x-6 gap-y-4 md:gap-y-1 text-[11px] md:text-xs font-serif font-thin tracking-widest uppercase">
            <div className="flex flex-col gap-1">
              <a
                href="#"
                className="hover-underline-animation transition-all"
              >
                About
              </a>
              <a
                href="#"
                className="hover-underline-animation transition-all"
              >
                Somerset West
              </a>
              <Link
                to="/"
                className="hover-underline-animation transition-all"
              >
                Greyton
              </Link>
            </div>
            <div className="hidden md:block w-px bg-fiore-green/30 h-12 mt-1"></div>
            <div className="flex flex-col gap-1">
              <a
                href="/#restaurant"
                className="hover-underline-animation transition-all"
              >
                Restaurant
              </a>
              <a
                href="/#menu"
                className="hover-underline-animation transition-all"
              >
                Menu
              </a>
              <a
                href="/#weddings"
                className="hover-underline-animation transition-all"
              >
                Wedding Venue
              </a>
            </div>
            <div className="hidden md:block w-px bg-fiore-green/30 h-12 mt-1"></div>
            <div className="flex flex-col gap-1">
              <a
                href="/#garden"
                className="hover-underline-animation transition-all"
              >
                Garden Centre
              </a>
              <Link
                to="/accommodation"
                className="hover-underline-animation transition-all"
              >
                Accommodation
              </Link>
              <a
                href="/#contact"
                className="hover-underline-animation transition-all"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-1 text-[#7a875a] hover:text-fiore-green transition-colors duration-300"
            >
              <FaInstagram size={32} />
            </a>
            <a
              href="#"
              className="p-1 text-[#7a875a] hover:text-fiore-green transition-colors duration-300"
            >
              <FaFacebook size={32} />
            </a>
            <a
              href="#"
              className="p-1 text-[#7a875a] hover:text-fiore-green transition-colors duration-300"
            >
              <FaLinkedin size={32} />
            </a>
            <a
              href="#"
              className="p-1 text-[#7a875a] hover:text-fiore-green transition-colors duration-300"
            >
              <FaYoutube size={36} />
            </a>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-start lg:items-end w-full lg:w-auto">
            <h4 className="text-[11px] md:text-xs font-serif font-thin uppercase tracking-widest mb-1">
              Subscribe to our newsletter
            </h4>
            <p className="text-[10px] uppercase tracking-wider mb-3">
              Information and commercial offers
            </p>
            <form
              className="flex w-full max-w-sm shadow-md"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                className="flex-1 bg-white border-y border-l border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-fiore-green text-fiore-text"
              />
              <button
                type="submit"
                className="bg-[#7a875a] text-white px-6 py-2 text-xs font-serif font-thin tracking-widest uppercase hover:bg-fiore-green transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Middle Section */}
        <div className="border-t border-fiore-green/30">
          <div className="max-w-[1400px] mx-auto px-6 py-3 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 text-[10px] uppercase tracking-wider leading-tight">
            {/* Contact Info */}
            <div className="flex flex-col">
              <span>10 Main Road, Greyton, Western Cape, 7233</span>
              <span>
                +27 (0) 28 254 9000 |{" "}
                <a
                  href="mailto:fiore@mweb.co.za"
                  className="font-bold hover-underline-animation transition-all"
                >
                  FIORE@MWEB.CO.ZA
                </a>
              </span>
            </div>

            {/* Credits */}
            <div className="flex flex-col max-w-2xl">
              <p>
                <span className="font-bold">Photography:</span>Provided by Fiore
              </p>
              <p>
                <span className="font-bold">Design & Dev:</span>{" "}
                Tribalhouse.co.za
              </p>
            </div>

            {/* Dev Logo/Text */}
            <div className="flex flex-col items-start lg:items-end">
              <span className="mb-0.5">Site design by</span>
              <span className="text-xl font-serif font-thin tracking-tight capitalize">
                Tribalhouse
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-fiore-green/30">
          <div className="max-w-[1400px] mx-auto px-6 pt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-wider">
            <span>(C) Fiore Garden Centre {new Date().getFullYear()}</span>
            <span className="hidden sm:inline text-fiore-green/30">|</span>
            <a
              href="#"
              className="hover-underline-animation transition-all"
            >
              Cookie Preferences
            </a>
            <span className="hidden sm:inline text-fiore-green/30">|</span>
            <a
              href="#"
              className="hover-underline-animation transition-all"
            >
              Legal Mentions
            </a>
            <span className="hidden sm:inline text-fiore-green/30">|</span>
            <a
              href="#"
              className="hover-underline-animation transition-all"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

function Home({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <main>
      <HeroSlider />
      <Intro onOpenBooking={onOpenBooking} />

      <div className="flex flex-col">
        <ZoneSection
          id="restaurant"
          title="The Restaurant"
          subtitle="Start your day with a hearty breakfast, enjoy a leisurely lunch or treat yourself to a delightful dinner. Our menu is crafted with fresh, local ingredients to satisfy every craving, any time of day. From classic favorites to chef’s specialities, there’s something for everyone at Fiore."
          imageSrc="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=1000"
          imageAlt="Wood-fired pizza"
          href="#restaurant"
          secondaryLinkText="View our Menu"
          secondaryLinkHref="#menu"
        />

        <ZoneSection
          id="garden"
          title="The Garden Centre"
          subtitle="Green thumbs and plant lovers will feel right at home in our garden centre. Browse a wide selection of plants, gardening tools and expert advice to help your garden thrive."
          imageSrc="/images/flowers.jpg"
          imageAlt="Bonsai trees in nursery"
          href="#garden"
          reverse
        />

        <ZoneSection
          id="accommodation"
          title="Accommodation"
          subtitle="Extend your visit and enjoy our cozy accommodation options. Whether you’re here for a weekend getaway or a special event, our rooms offer comfort and convenience in a tranquil setting."
          imageSrc="/images/bed2.jpg"
          imageAlt="Luxury bedroom interior"
          href="/accommodation"
        />

        <ZoneSection
          id="wellness"
          title="Our Onsite Spa"
          subtitle="Take a break from the everyday hustle and indulge in some self-care at our onsite spa. Our professional therapists offer a range of treatments designed to relax, refresh, and rejuvenate you."
          imageSrc="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000"
          imageAlt="Spa and wellness setting"
          href="#wellness"
          reverse
        />

        <ZoneSection
          id="weddings"
          title="Weddings & Events"
          subtitle="Planning a celebration, wedding, or corporate event? Our beautiful venue provides the ideal setting for gatherings of all sizes. With flexible indoor and outdoor spaces, Fiore ensures your event is both seamless and unforgettable."
          imageSrc="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000"
          imageAlt="Wedding table setting in garden"
          href="#weddings"
        />
      </div>
    </main>
  );
}

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-[#7a875a] text-white shadow-lg hover:bg-fiore-green transition-all duration-300"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen font-sans text-fiore-text bg-fiore-bg selection:bg-fiore-green selection:text-white">
        <Header onOpenBooking={() => setIsBookingOpen(true)} />

        <Routes>
          <Route
            path="/"
            element={<Home onOpenBooking={() => setIsBookingOpen(true)} />}
          />
          <Route path="/accommodation" element={<Accommodation onOpenBooking={() => setIsBookingOpen(true)} />} />
        </Routes>

        <Footer />

        <BackToTop />

        <AnimatePresence>
          {isBookingOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                onClick={() => setIsBookingOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-fiore-bg z-50 shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-serif font-thin text-fiore-green uppercase tracking-widest">
                    Book Your Visit
                  </h2>
                  <button
                    onClick={() => setIsBookingOpen(false)}
                    className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-fiore-green" />
                  </button>
                </div>

                <form
                  action="https://formsubmit.co/giles@tribalhouse.co.za"
                  method="POST"
                  className="flex flex-col gap-5"
                >
                  <input
                    type="hidden"
                    name="_subject"
                    value="New Booking Request from Fiore Website"
                  />
                  <input type="hidden" name="_captcha" value="false" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs uppercase tracking-widest text-fiore-muted">
                        First Name
                      </label>
                      <input
                        name="First_Name"
                        required
                        type="text"
                        className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs uppercase tracking-widest text-fiore-muted">
                        Last Name
                      </label>
                      <input
                        name="Last_Name"
                        required
                        type="text"
                        className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs uppercase tracking-widest text-fiore-muted">
                        Email
                      </label>
                      <input
                        name="Email"
                        required
                        type="email"
                        className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs uppercase tracking-widest text-fiore-muted">
                        Phone
                      </label>
                      <input
                        name="Phone"
                        required
                        type="tel"
                        className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs uppercase tracking-widest text-fiore-muted">
                        Date
                      </label>
                      <input
                        name="Date"
                        required
                        type="date"
                        className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors text-fiore-text"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs uppercase tracking-widest text-fiore-muted">
                        Guests
                      </label>
                      <select
                        name="Guests"
                        className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors text-fiore-text"
                      >
                        <option value="1 Person">1 Person</option>
                        <option value="2 People">2 People</option>
                        <option value="3 People">3 People</option>
                        <option value="4 People">4 People</option>
                        <option value="5+ People">5+ People</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs uppercase tracking-widest text-fiore-muted">
                      Interest
                    </label>
                    <select
                      name="Interest"
                      className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors text-fiore-text"
                    >
                      <option value="Restaurant Reservation">
                        Restaurant Reservation
                      </option>
                      <option value="Accommodation">Accommodation</option>
                      <option value="Wedding/Event Venue">
                        Wedding/Event Venue
                      </option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs uppercase tracking-widest text-fiore-muted">
                      Message (Optional)
                    </label>
                    <textarea
                      name="Message"
                      rows={3}
                      className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-fiore-green transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="mt-4 bg-[#7a875a] text-white px-8 py-4 text-sm font-serif font-thin tracking-widest uppercase hover:bg-fiore-green transition-colors duration-300"
                  >
                    Submit Request
                  </button>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}
