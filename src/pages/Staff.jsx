import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Phone, Mail, ArrowRight, Sparkles, Check, Maximize2, X, Loader2, ImageOff, RefreshCw } from 'lucide-react';
import { staffMembers } from '../data/staffData';

// Reusable Staff Photo Lightbox Modal
function StaffPhotoPreview({ selectedStaff, onClose }) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [imgSrc, setImgSrc] = useState('');
  const imgRef = useRef(null);

  // Synchronize imgSrc when selectedStaff changes
  useEffect(() => {
    if (selectedStaff) {
      const initialSrc = selectedStaff.currentImage || selectedStaff.image || selectedStaff.fallbackImage;
      setImgSrc(initialSrc);
      setImageLoading(true);
      setImageError(false);
    }
  }, [selectedStaff]);

  // Handle cached image: if already loaded in browser memory, onLoad might not fire
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgSrc) {
      if (imgRef.current.naturalWidth > 0) {
        setImageLoading(false);
        setImageError(false);
      }
    }
  }, [imgSrc]);

  // Close on Escape key and lock body scroll
  useEffect(() => {
    if (!selectedStaff) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedStaff, onClose]);

  if (!selectedStaff) return null;

  const handleImageLoad = () => {
    setImageLoading(false);
    setImageError(false);
  };

  const handleImageError = () => {
    if (selectedStaff.fallbackImage && imgSrc !== selectedStaff.fallbackImage) {
      setImgSrc(selectedStaff.fallbackImage);
    } else {
      setImageLoading(false);
      setImageError(true);
    }
  };

  const handleRetry = (e) => {
    e.stopPropagation();
    setImageLoading(true);
    setImageError(false);
    const retrySrc = selectedStaff.currentImage || selectedStaff.image || selectedStaff.fallbackImage;
    setImgSrc('');
    setTimeout(() => {
      setImgSrc(retrySrc);
    }, 50);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={`Profile Photo of ${selectedStaff.name}`}
      >
        {/* Backdrop overlay with blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Content Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="relative z-10 max-w-lg sm:max-w-xl md:max-w-2xl w-full flex flex-col items-center pointer-events-none"
        >
          <div className="relative pointer-events-auto bg-slate-900/95 dark:bg-[#070b1a]/95 border border-slate-700/60 dark:border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl flex flex-col w-full max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 bg-slate-950/80 border-b border-slate-800/80">
              <div className="flex flex-col min-w-0 pr-3">
                <span className="text-[10px] sm:text-xs font-bold text-brand-300 uppercase tracking-widest">
                  {selectedStaff.designation}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {selectedStaff.name}
                </h3>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="p-2 sm:p-2.5 rounded-xl bg-slate-800/80 hover:bg-brand text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0 min-w-[38px] min-h-[38px] flex items-center justify-center"
                aria-label="Close photo preview"
                title="Close (Esc)"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Photo Viewport Area */}
            <div
              className="relative flex items-center justify-center p-3 sm:p-6 bg-slate-950 select-none overflow-hidden min-h-[260px] sm:min-h-[380px] md:min-h-[460px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 1. Loading Spinner State */}
              {imageLoading && !imageError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 z-10 pointer-events-none bg-slate-950/60 backdrop-blur-xs">
                  <Loader2 className="h-8 w-8 text-brand animate-spin" />
                  <span className="text-[11px] text-slate-400 font-medium tracking-wide">Loading photo...</span>
                </div>
              )}

              {/* 2. Error State with Retry Button */}
              {imageError && (
                <div className="flex flex-col items-center justify-center text-center p-6 space-y-3 z-10 max-w-xs">
                  <div className="p-3.5 rounded-2xl bg-brand/10 border border-brand/20 text-brand-300">
                    <ImageOff className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Photo Unavailable</h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      Unable to display high-resolution profile photo.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-brand text-xs font-semibold text-white transition-colors cursor-pointer mt-2"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Try Again</span>
                  </button>
                </div>
              )}

              {/* 3. Success Photo Display */}
              {imgSrc && !imageError && (
                <img
                  ref={imgRef}
                  src={imgSrc}
                  alt={`${selectedStaff.name} - ${selectedStaff.designation}`}
                  onLoad={handleImageLoad}
                  onError={handleImageError}
                  className={`max-w-[95vw] sm:max-w-full max-h-[60vh] sm:max-h-[68vh] md:max-h-[72vh] w-auto h-auto object-contain rounded-2xl shadow-2xl transition-opacity duration-300 ${
                    imageLoading ? 'opacity-0' : 'opacity-100'
                  }`}
                />
              )}
            </div>

            {/* Modal Footer Description */}
            {selectedStaff.description && (
              <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-slate-950/90 border-t border-slate-800/80">
                <p className="text-xs text-slate-300/90 line-clamp-2 font-light leading-relaxed">
                  {selectedStaff.description}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Individual Staff Card Component with robust image fallback handling and photo preview trigger
function StaffCard({ member, index, onPreviewPhoto }) {
  const [imgSrc, setImgSrc] = useState(member.image);
  const [copied, setCopied] = useState(false);

  const handleImageError = () => {
    if (imgSrc !== member.fallbackImage && member.fallbackImage) {
      setImgSrc(member.fallbackImage);
    } else {
      setImgSrc(
        `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="%23651631"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>`
      );
    }
  };

  const handleCopyPhone = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const phoneToCopy = member.phone || '+94777635657';
    navigator.clipboard.writeText(phoneToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cleanPhone = member.phone ? member.phone.replace(/[\s()-]/g, '') : '94777635657';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="card-premium p-6 sm:p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)] max-w-md transition-all duration-300"
    >
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-brand/10 dark:bg-brand-950/30 blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

      <div>
        {/* Profile Image & Avatar with Interactive Zoom Trigger */}
        <div
          onClick={() => onPreviewPhoto({ ...member, currentImage: imgSrc })}
          role="button"
          tabIndex={0}
          aria-label={`View full-size photo of ${member.name}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onPreviewPhoto({ ...member, currentImage: imgSrc });
            }
          }}
          className="relative mb-6 w-28 h-28 sm:w-32 sm:h-32 shrink-0 cursor-pointer group/photo select-none"
        >
          <div className="absolute -inset-1 bg-gradient-to-tr from-brand to-brand-700 rounded-3xl opacity-30 group-hover/photo:opacity-85 blur-sm transition-all duration-300" />
          <img
            src={imgSrc}
            onError={handleImageError}
            alt={`${member.name} - ${member.designation}`}
            width={128}
            height={128}
            className="relative z-10 w-full h-full object-cover rounded-2xl sm:rounded-3xl border-2 border-white dark:border-slate-800 shadow-md group-hover/photo:scale-[1.04] transition-transform duration-300 bg-slate-100 dark:bg-slate-800"
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
          />

          {/* Zoom Hover/Touch Indicator Badge */}
          <div className="absolute inset-0 z-20 rounded-2xl sm:rounded-3xl bg-slate-950/35 opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <span className="p-2 rounded-xl bg-slate-950/75 backdrop-blur-md text-white border border-white/20 shadow-lg scale-90 group-hover/photo:scale-100 transition-transform">
              <Maximize2 className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* Designation Badge */}
        <span className="inline-block text-xs font-bold text-[#800020] dark:text-[#ECC0CB] bg-[#FDF6F7] dark:bg-[#800020]/30 border border-[#E9E1E3] dark:border-[#D4AF37]/30 px-3 py-1 rounded-full mb-2">
          {member.designation}
        </span>

        {/* Name */}
        <h3 className="text-xl sm:text-2xl font-bold text-[#800020] dark:text-white group-hover:text-[#5C0017] dark:group-hover:text-[#D4AF37] transition-colors">
          {member.name}
        </h3>

        {/* Short Description */}
        {member.description && (
          <p className="text-xs sm:text-sm text-[#292329]/80 dark:text-slate-300 font-normal leading-relaxed mt-2.5 mb-6">
            {member.description}
          </p>
        )}
      </div>

      {/* Phone Number & Direct Actions */}
      <div className="pt-4 border-t border-[#E9E1E3] dark:border-white/10 mt-auto flex items-center justify-between gap-3">
        {member.phone ? (
          <a
            href={`tel:${cleanPhone}`}
            className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#292329] dark:text-slate-200 hover:text-[#800020] dark:hover:text-[#D4AF37] transition-colors group/tel"
            aria-label={`Call ${member.name} at ${member.phone}`}
          >
            <span className="p-2 rounded-xl bg-[#FDF6F7] dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-transparent group-hover/tel:bg-[#800020] group-hover/tel:text-white transition-colors duration-200 shrink-0">
              <Phone className="h-4 w-4" />
            </span>
            <span className="font-semibold tracking-wide whitespace-nowrap">{member.phone}</span>
          </a>
        ) : (
          <a
            href={`tel:+94777635657`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#292329] dark:text-slate-300 hover:text-[#800020] dark:hover:text-[#D4AF37] transition-colors group/tel"
            aria-label={`Contact ${member.name} through campus reception`}
            title="Campus Desk Line"
          >
            <span className="p-2 rounded-xl bg-[#FDF6F7] dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-transparent group-hover/tel:bg-[#800020] group-hover/tel:text-white transition-colors duration-200 shrink-0">
              <Phone className="h-4 w-4" />
            </span>
            <span className="font-semibold tracking-wide whitespace-nowrap">+94 77 763 5657</span>
          </a>
        )}

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick Copy Phone Button */}
          <button
            onClick={handleCopyPhone}
            type="button"
            aria-label={`Copy contact number for ${member.name}`}
            title={copied ? "Copied!" : "Copy Phone"}
            className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
              copied
                ? 'bg-[#FDF6F7] dark:bg-[#800020]/30 border-[#D4AF37] text-[#800020] dark:text-[#D4AF37]'
                : 'border-[#E9E1E3] dark:border-white/10 text-[#6E636B] hover:text-[#800020] hover:border-[#800020] hover:bg-[#FDF6F7] dark:hover:bg-white/5'
            }`}
          >
            {copied ? <Check className="h-4 w-4" /> : <span className="text-[10px] font-bold uppercase px-0.5">Copy</span>}
          </button>

          {/* Email Link */}
          {member.email && (
            <a
              href={`mailto:${member.email}?subject=Inquiry for ${encodeURIComponent(member.name)}`}
              className="p-2 rounded-xl border border-[#E9E1E3] dark:border-white/10 text-[#6E636B] hover:text-[#800020] hover:border-[#800020] dark:hover:text-[#D4AF37] transition-colors"
              title={`Email ${member.name}`}
              aria-label={`Email ${member.name}`}
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Staff() {
  const [previewStaff, setPreviewStaff] = useState(null);

  const handleClosePreview = useCallback(() => {
    setPreviewStaff(null);
  }, []);

  return (
    <div className="w-full flex-grow pt-24 sm:pt-28 bg-[#F8F5F2] dark:bg-[#140A0E] transition-colors relative overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[#800020]/[0.05] dark:bg-[#800020]/15 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10 sm:py-14">
        
        {/* 1. Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="section-badge inline-flex items-center gap-2">
              <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
              Our Academic & Administrative Team
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#800020] dark:text-white leading-[1.15]"
          >
            Meet Our <span className="text-[#A83250] dark:text-[#E8CC6B]">Staff</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-[#292329]/80 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Dedicated professionals committed to supporting our students and delivering quality education.
          </motion.p>
        </div>

        {/* 2. Staff Grid Section */}
        <section className="mb-20 sm:mb-28">
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
            {staffMembers.map((member, index) => (
              <StaffCard
                key={member.id}
                member={member}
                index={index}
                onPreviewPhoto={(staff) => setPreviewStaff(staff)}
              />
            ))}
          </div>
        </section>

        {/* 3. Supporting Information / Inquiry Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#800020] via-[#6E001B] to-[#470012] border border-[#D4AF37]/40 p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto space-y-6 shadow-2xl">
          <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[#A83250]/25 blur-3xl pointer-events-none" />

          <div className="inline-flex p-3.5 rounded-2xl bg-white/10 border border-[#D4AF37]/40 text-[#F5DC84] mx-auto">
            <Sparkles className="h-6 w-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
            Have Questions for our Faculty or Staff?
          </h2>
          <p className="text-sm sm:text-base text-[#F7E3E8]/90 font-light max-w-2xl mx-auto leading-relaxed">
            Our student support and admissions desk are always available to help you choose the right diploma, schedule campus visits, and guide your enrollment.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="bg-white hover:bg-[#F8F5F2] text-[#800020] font-bold px-6 py-3.5 rounded-xl shadow-md flex items-center gap-2 text-sm transition-all"
            >
              <span>Contact Campus Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/courses"
              className="px-6 py-3.5 rounded-xl border border-white/35 hover:border-[#D4AF37] hover:bg-white/10 text-white font-semibold text-sm transition-all duration-300"
            >
              Browse Available Courses
            </Link>
          </div>
        </section>

      </div>

      {/* Staff Photo Preview Lightbox Modal */}
      <StaffPhotoPreview
        selectedStaff={previewStaff}
        onClose={handleClosePreview}
      />
    </div>
  );
}
