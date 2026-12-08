import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  ExternalLink,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { CAMPUS_LOCATION } from '../config/location';

const GOOGLE_MAPS_PLACE_URL = CAMPUS_LOCATION.googleMapsUrl;
const GOOGLE_MAPS_DIRECTIONS_URL = CAMPUS_LOCATION.googleMapsDirectionsUrl;
const GOOGLE_MAPS_EMBED_URL = CAMPUS_LOCATION.googleMapsEmbedUrl;

export default function CampusLocationSection() {
  const sectionRef = useRef(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  // Lazy-load the Google Maps iframe only when user scrolls near this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadMap) return;

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  // Timeout fallback in case iframe takes too long or fails silently
  useEffect(() => {
    if (!shouldLoadMap || mapLoaded || mapError) return;
    const timer = setTimeout(() => {
      if (!mapLoaded) {
        setMapError(true);
      }
    }, 15000);
    return () => clearTimeout(timer);
  }, [shouldLoadMap, mapLoaded, mapError, retryKey]);

  const handleRetryMap = () => {
    setMapError(false);
    setMapLoaded(false);
    setRetryKey((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="campus-location"
      aria-labelledby="find-our-campus-heading"
      className="py-16 sm:py-24 bg-[#F8F5F2] dark:bg-[#140A0E] border-b border-[#E9E1E3] dark:border-white/[0.06] transition-colors relative overflow-hidden"
    >
      {/* Subtle ambient background accent matching site theme */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,780px)] h-72 bg-[#800020]/5 dark:bg-[#800020]/20 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3"
        >
          <span className="section-badge">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            Campus Location
          </span>
          <h2
            id="find-our-campus-heading"
            className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white"
          >
            Find Our Campus
          </h2>
          <p className="text-sm sm:text-base text-[#292329]/75 dark:text-slate-300 font-normal">
            Discover our campus location and plan your visit with ease.
          </p>
        </motion.div>

        {/* Main Responsive Split Grid: Location Details (Left) + Interactive Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* LEFT SIDE — Location Information */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="card-premium w-full p-6 sm:p-8 rounded-3xl flex flex-col justify-between gap-6">
              <div className="space-y-6">
                {/* Campus Header */}
                <div className="flex items-start gap-4 pb-5 border-b border-[#E9E1E3] dark:border-white/[0.08]">
                  <div className="bg-[#800020] text-white p-3.5 rounded-2xl shadow-md border border-[#D4AF37]/40 shrink-0">
                    <MapPin className="h-6 w-6 text-[#F5DC84]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#A83250] dark:text-[#D4AF37] block mb-0.5">
                      Official Main Campus
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#800020] dark:text-white tracking-tight">
                      {CAMPUS_LOCATION.name}
                    </h3>
                  </div>
                </div>

                {/* Verified Contact & Address Items */}
                <div className="space-y-4">
                  {/* Complete Address */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/[0.06]">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-transparent shrink-0 mt-0.5">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E636B] dark:text-slate-400 block">
                        Campus Address
                      </span>
                      <p className="text-xs sm:text-sm text-[#292329] dark:text-slate-200 leading-relaxed font-medium break-words">
                        {CAMPUS_LOCATION.fullAddress}
                      </p>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/[0.06]">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-transparent shrink-0 mt-0.5">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E636B] dark:text-slate-400 block">
                        Phone
                      </span>
                      <a
                        href={CAMPUS_LOCATION.phoneHref}
                        className="text-xs sm:text-sm font-bold text-[#800020] dark:text-white hover:text-[#5C0017] dark:hover:text-[#D4AF37] transition-colors inline-block"
                      >
                        {CAMPUS_LOCATION.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/[0.06]">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-transparent shrink-0 mt-0.5">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E636B] dark:text-slate-400 block">
                        Email
                      </span>
                      <a
                        href={CAMPUS_LOCATION.emailHref}
                        className="text-xs sm:text-sm font-semibold text-[#292329] dark:text-slate-200 hover:text-[#800020] dark:hover:text-[#D4AF37] transition-colors break-all inline-block"
                      >
                        {CAMPUS_LOCATION.email}
                      </a>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/[0.06]">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-transparent shrink-0 mt-0.5">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E636B] dark:text-slate-400 block">
                        Opening Hours
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-[#292329] dark:text-slate-200">
                        {CAMPUS_LOCATION.openingHours}
                      </p>
                      <span className="text-[11px] font-semibold text-[#800020] dark:text-[#D4AF37] block">
                        {CAMPUS_LOCATION.openingHoursNote}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-3">
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full min-h-[48px] py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2.5 text-sm font-bold touch-manipulation group"
                >
                  <Navigation className="h-4 w-4 text-[#F5DC84] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={GOOGLE_MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full min-h-[44px] py-2.5 px-5 rounded-2xl flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold touch-manipulation"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#800020] dark:text-[#D4AF37]" />
                  <span>Open Exact Pin in Google Maps</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE — Interactive Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="card-premium w-full p-2.5 sm:p-3.5 rounded-3xl flex flex-col">
              {/* Fixed-height responsive map container to prevent CLS */}
              <div className="relative w-full h-[320px] sm:h-[390px] md:h-[430px] lg:h-full lg:min-h-[470px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-white/[0.06]">
                {/* Loading Placeholder */}
                {!mapLoaded && !mapError && (
                  <div
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-100/95 dark:bg-slate-900/95 p-6 text-center"
                    aria-live="polite"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-brand/10 dark:bg-brand-950/60 flex items-center justify-center text-brand dark:text-brand-300">
                      <MapPin className="h-6 w-6 animate-bounce" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        Loading Interactive Campus Map...
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        CLIC Campus • Sagama Road, Akkaraipattu
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full border-2 border-brand/25 border-t-brand animate-spin mt-1" />
                  </div>
                )}

                {/* Offline / Load Failure Fallback */}
                {mapError && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-slate-100 dark:bg-slate-900 p-6 text-center">
                    <div className="h-12 w-12 rounded-2xl bg-brand/10 dark:bg-brand-950/60 flex items-center justify-center text-brand dark:text-brand-300">
                      <AlertCircle className="h-6 w-6" />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        Interactive Map Preview Unavailable
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        1st Floor, Pradesa Saba Market Complex, Sagama Road, Akkaraipattu, Sri Lanka
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleRetryMap}
                        className="btn-ghost px-4 py-2.5 text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Retry Map</span>
                      </button>
                      <a
                        href={GOOGLE_MAPS_DIRECTIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary px-4 py-2.5 text-xs flex items-center gap-1.5"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* Lazy-Mounted Interactive Google Maps Embed */}
                {shouldLoadMap && !mapError && (
                  <iframe
                    key={retryKey}
                    title="CLIC Campus Location Map — 1st Floor, Pradesa Saba Market Complex, Sagama Road, Akkaraipattu"
                    src={GOOGLE_MAPS_EMBED_URL}
                    className="w-full h-full border-0 rounded-2xl"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setMapLoaded(true)}
                    onError={() => setMapError(true)}
                  />
                )}
              </div>

              {/* Map Bottom Info Strip */}
              <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium truncate">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">Interactive Map • Zoom &amp; Explore Surrounding Streets</span>
                </span>
                <a
                  href={GOOGLE_MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-brand dark:text-brand-300 hover:underline shrink-0"
                >
                  <span>View Larger Map</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
