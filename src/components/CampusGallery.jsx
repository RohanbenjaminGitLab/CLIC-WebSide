import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageOff, ChevronLeft, ChevronRight, X, Maximize2, Sparkles, FolderOpen, Loader2 } from 'lucide-react';
import { CATEGORIES, CATEGORY_FOLDER_MAP, getAllGalleryImages } from '../data/galleryCategories';

// Memoized Gallery Image Card with progressive skeleton loading and zero layout shift
const GalleryImageCard = React.memo(function GalleryImageCard({ image, index, onSelect }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '50px' }}
      transition={{ duration: 0.35, delay: (index % 8) * 0.04 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(index)}
      className="group relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-2xl hover:shadow-brand/20 transition-all duration-300 cursor-pointer aspect-[4/3] xs:aspect-[4/3] sm:aspect-square"
    >
      {/* Progressive Skeleton Loader Placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800/70 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-brand/30 border-t-brand animate-spin" />
        </div>
      )}

      {/* Optimized Responsive Picture / WebP */}
      <picture className="w-full h-full block">
        <source srcSet={image.thumbUrl || image.url} type="image/webp" />
        <img
          src={image.thumbUrl || image.url}
          alt={image.title}
          loading="lazy"
          decoding="async"
          width={400}
          height={400}
          onLoad={() => setIsLoaded(true)}
          onError={(e) => {
            if (e.currentTarget.src !== image.url && image.url) {
              e.currentTarget.src = image.url;
            } else {
              setHasError(true);
            }
            setIsLoaded(true);
          }}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </picture>

      {/* Category Chip always visible on mobile */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none">
        <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-white bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 shadow-sm">
          {image.category}
        </span>
      </div>

      {/* Gradient Hover/Focus Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-20">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
            {image.title}
          </h3>
          <div className="p-2 rounded-xl bg-white/20 text-white backdrop-blur-md shrink-0 group-hover:scale-105 transition-transform">
            <Maximize2 className="h-4 w-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function CampusGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxLoading, setLightboxLoading] = useState(true);
  const tabsContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Load all frontend gallery images
  const allImages = useMemo(() => getAllGalleryImages(), []);

  // Filter images based on selected category tab
  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') {
      return allImages;
    }
    return allImages.filter(
      (img) => img.category?.trim().toLowerCase() === activeCategory.trim().toLowerCase()
    );
  }, [allImages, activeCategory]);

  // Check category scroll capability for left/right buttons & fade indicators
  const checkScroll = useCallback(() => {
    const el = tabsContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = tabsContainerRef.current;
    if (!el) return;

    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  // Smooth scroll left and right for category tabs
  const scrollTabs = (direction) => {
    const el = tabsContainerRef.current;
    if (!el) return;
    const scrollAmount = Math.max(el.clientWidth * 0.6, 200);
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  // Category tab selection with auto-scroll into view
  const handleCategorySelect = (catName, event) => {
    setActiveCategory(catName);
    setLightboxIndex(null);

    if (event?.currentTarget && tabsContainerRef.current) {
      const button = event.currentTarget;
      const container = tabsContainerRef.current;
      const buttonLeft = button.offsetLeft;
      const buttonWidth = button.offsetWidth;
      const containerWidth = container.offsetWidth;
      const targetScroll = buttonLeft - (containerWidth / 2) + (buttonWidth / 2);

      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  // Modal navigation
  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null || filteredImages.length === 0) return;
    setLightboxLoading(true);
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  }, [lightboxIndex, filteredImages.length]);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null || filteredImages.length === 0) return;
    setLightboxLoading(true);
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  }, [lightboxIndex, filteredImages.length]);

  // Keyboard navigation and lock body scroll during lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, handlePrev, handleNext]);

  // Preload adjacent images
  useEffect(() => {
    if (lightboxIndex === null || filteredImages.length <= 1) return;

    const nextIndex = (lightboxIndex + 1) % filteredImages.length;
    const prevIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;

    const nextImg = new Image();
    nextImg.src = filteredImages[nextIndex]?.fullUrl || filteredImages[nextIndex]?.url;

    const prevImg = new Image();
    prevImg.src = filteredImages[prevIndex]?.fullUrl || filteredImages[prevIndex]?.url;
  }, [lightboxIndex, filteredImages]);

  return (
    <section id="gallery" className="w-full py-10 sm:py-16 md:py-20 scroll-mt-24 transition-colors">
      {/* Gallery Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 px-4 space-y-3 sm:space-y-4">
        <span className="section-badge inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-brand dark:text-brand-300 shrink-0" />
          Frontend Campus Gallery
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-950 dark:text-white leading-tight">
          Campus Gallery
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
          Explore campus activities, sports meets, seminars, special days, awarding ceremonies, and events.
        </p>
      </div>

      {/* Responsive Filter Tabs Bar with Left/Right Scroll Controls */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 mb-10 sm:mb-12">
        <div className="relative flex items-center group/tabbar">
          
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => scrollTabs('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll categories left"
            className={`hidden sm:flex items-center justify-center h-10 w-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md text-slate-700 dark:text-slate-200 hover:bg-brand hover:text-white dark:hover:bg-brand dark:hover:text-white transition-all shrink-0 mr-2 z-10 cursor-pointer ${
              !canScrollLeft ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:scale-105 active:scale-95'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Left Gradient Fade Mask */}
          {canScrollLeft && (
            <div className="hidden sm:block absolute left-12 top-0 bottom-0 w-10 bg-gradient-to-r from-white dark:from-[#060912] to-transparent pointer-events-none z-[5]" />
          )}

          {/* Scrolling Categories List */}
          <div
            ref={tabsContainerRef}
            className="flex items-center gap-2 overflow-x-auto scrollbar-none py-2 px-1 scroll-smooth w-full select-none"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {CATEGORIES.map((catName) => {
              const isActive = activeCategory === catName;
              return (
                <button
                  key={catName}
                  type="button"
                  onClick={(e) => handleCategorySelect(catName, e)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer select-none touch-manipulation ${
                    isActive
                      ? 'bg-gradient-to-r from-brand to-brand-800 text-white shadow-lg shadow-brand/25 font-bold scale-[1.02]'
                      : 'card-premium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{catName}</span>
                </button>
              );
            })}
          </div>

          {/* Right Gradient Fade Mask */}
          {canScrollRight && (
            <div className="hidden sm:block absolute right-12 top-0 bottom-0 w-10 bg-gradient-to-l from-white dark:from-[#060912] to-transparent pointer-events-none z-[5]" />
          )}

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => scrollTabs('right')}
            disabled={!canScrollRight}
            aria-label="Scroll categories right"
            className={`hidden sm:flex items-center justify-center h-10 w-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md text-slate-700 dark:text-slate-200 hover:bg-brand hover:text-white dark:hover:bg-brand dark:hover:text-white transition-all shrink-0 ml-2 z-10 cursor-pointer ${
              !canScrollRight ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:scale-105 active:scale-95'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile scroll hint */}
        <div className="flex sm:hidden items-center justify-between px-2 pt-2 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand" />
            {filteredImages.length} {filteredImages.length === 1 ? 'image' : 'images'}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 italic">
            Swipe categories left / right →
          </span>
        </div>
      </div>

      {/* Gallery Grid or Clean Empty State */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {filteredImages.length > 0 ? (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6"
            >
              {filteredImages.map((image, idx) => (
                <GalleryImageCard
                  key={image.id || idx}
                  image={image}
                  index={idx}
                  onSelect={(i) => {
                    setLightboxLoading(true);
                    setLightboxIndex(i);
                  }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeCategory}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="card-premium rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto my-6 flex flex-col items-center justify-center space-y-4"
            >
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-brand/10 dark:bg-brand-950/40 border border-brand/20 flex items-center justify-center text-brand dark:text-brand-300 shadow-inner">
                  {activeCategory === 'All' ? (
                    <FolderOpen className="h-8 w-8 sm:h-10 sm:w-10 stroke-[1.5]" />
                  ) : (
                    <ImageOff className="h-8 w-8 sm:h-10 sm:w-10 stroke-[1.5]" />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-brand text-white p-1 rounded-full text-[10px] shadow-sm">
                  <Sparkles className="h-3 w-3" />
                </div>
              </div>

              <div className="space-y-1.5 px-2">
                <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                  No images available in this category yet.
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-light max-w-md mx-auto leading-relaxed">
                  {activeCategory === 'All'
                    ? 'Place images inside public/gallery/ folders or list them in galleryImages in src/data/galleryCategories.js.'
                    : `Category "${activeCategory}" is ready. Add images into public/gallery/${CATEGORY_FOLDER_MAP[activeCategory] || ''}/ and list them in src/data/galleryCategories.js.`}
                </p>
              </div>

              {activeCategory !== 'All' && CATEGORY_FOLDER_MAP[activeCategory] && (
                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-200/60 dark:border-slate-800">
                    <span>Folder:</span>
                    <code className="text-brand font-mono">
                      public/gallery/{CATEGORY_FOLDER_MAP[activeCategory]}/
                    </code>
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Responsive Lightbox / Zoom Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredImages[lightboxIndex] && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl cursor-pointer"
            />

            {/* Modal Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="relative z-10 max-w-5xl w-full flex flex-col items-center pointer-events-none"
            >
              <div className="relative pointer-events-auto bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col w-full">
                
                {/* Modal Header */}
                <div className="flex items-center justify-between px-4 py-3 sm:p-4 bg-slate-950/90 border-b border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] sm:text-xs font-bold text-brand-300 uppercase tracking-widest bg-brand-950/80 px-3 py-1 rounded-full border border-brand-800/50">
                      {filteredImages[lightboxIndex].category}
                    </span>
                    <span className="text-[11px] sm:text-xs text-slate-400 font-medium">
                      {lightboxIndex + 1} / {filteredImages.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-slate-800 hover:bg-brand text-slate-300 hover:text-white transition-colors cursor-pointer touch-manipulation"
                    aria-label="Close Lightbox"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Main Lightbox Image Viewport */}
                <div className="relative flex items-center justify-center p-3 sm:p-6 bg-slate-950 min-h-[220px] sm:min-h-[350px] md:min-h-[420px] select-none">
                  {lightboxLoading && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      <Loader2 className="h-8 w-8 text-brand animate-spin opacity-80" />
                    </div>
                  )}

                  <picture className="flex items-center justify-center">
                    <source
                      srcSet={filteredImages[lightboxIndex].fullUrl || filteredImages[lightboxIndex].url}
                      type="image/webp"
                    />
                    <img
                      src={filteredImages[lightboxIndex].fullUrl || filteredImages[lightboxIndex].url}
                      alt={filteredImages[lightboxIndex].title}
                      decoding="async"
                      onLoad={() => setLightboxLoading(false)}
                      onError={(e) => {
                        if (e.currentTarget.src !== filteredImages[lightboxIndex].url) {
                          e.currentTarget.src = filteredImages[lightboxIndex].url;
                        }
                        setLightboxLoading(false);
                      }}
                      className={`max-h-[55vh] sm:max-h-[65vh] md:max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl transition-opacity duration-300 ${
                        lightboxLoading ? 'opacity-40' : 'opacity-100'
                      }`}
                    />
                  </picture>

                  {/* Previous / Next Controls */}
                  {filteredImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/85 hover:bg-brand text-white border border-slate-700/60 shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation z-20"
                        aria-label="Previous Image"
                      >
                        <ChevronLeft className="h-5 sm:h-6 w-5 sm:w-6" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/85 hover:bg-brand text-white border border-slate-700/60 shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer touch-manipulation z-20"
                        aria-label="Next Image"
                      >
                        <ChevronRight className="h-5 sm:h-6 w-5 sm:w-6" />
                      </button>
                    </>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="px-5 py-3.5 sm:py-4 bg-slate-950/95 border-t border-slate-800/80 text-center">
                  <h3 className="text-xs sm:text-base font-bold text-white truncate max-w-lg mx-auto">
                    {filteredImages[lightboxIndex].title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
