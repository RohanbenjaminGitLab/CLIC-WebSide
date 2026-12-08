import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, GraduationCap, ChevronRight, Search, Phone, MapPin, Sparkles } from 'lucide-react';
import CourseSearchModal from '../components/CourseSearchModal';
import { CAMPUS_LOCATION } from '../config/location';

export default function Navbar({ isDark, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Staff', path: '/staff' },
    { name: 'Courses', path: '/courses' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = () => {
    if (isOpen) setIsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">

        {/* ── 1. Premium Institutional Top Bar ── */}
        <div className={`bg-gradient-to-r from-[#5C0017] via-[#800020] to-[#5C0017] text-white/95 text-[10px] sm:text-xs transition-all duration-400 border-b border-[#D4AF37]/25 ${
          isScrolled ? 'hidden md:block py-1.5' : 'py-1.5 sm:py-2'
        }`}>
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-2 overflow-hidden">

            {/* Left: Admissions + Location */}
            <div className="flex items-center gap-2 sm:gap-5 truncate">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5DC84] shrink-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]" />
                </span>
                <span>Admissions 2026 Open</span>
              </span>

              <span className="hidden sm:inline text-white/30">•</span>

              <a
                href={CAMPUS_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#F5DC84] transition-colors"
                title="Sagama Road, Akkaripattu"
              >
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate max-w-[200px] md:max-w-none">Sagama Road, Akkaripattu</span>
              </a>
            </div>

            {/* Right: Contact Info */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <a href="tel:+94777635657" className="inline-flex items-center gap-1 hover:text-[#F5DC84] transition-colors font-medium">
                <Phone className="h-3 w-3 text-[#D4AF37] shrink-0" />
                <span className="hidden xs:inline">+94 77 763 5657</span>
                <span className="xs:hidden">Call Desk</span>
              </a>
              <span className="hidden md:inline text-white/30">•</span>
              <a href="https://wa.me/94777635657" target="_blank" rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1 hover:text-[#F5DC84] transition-colors">
                <span>WhatsApp Desk</span>
              </a>
              <span className="hidden lg:inline text-white/30">•</span>
              <Link to="/courses#course-offers"
                className="hidden lg:inline-flex items-center gap-1 text-[#F5DC84] hover:text-white font-bold transition-colors">
                <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                <span>Combo Offers (Save up to Rs. 25k)</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── 2. Premium Main Navigation ── */}
        <div className={`transition-all duration-500 ${
          isScrolled
            ? 'glass-navbar-light dark:glass-navbar-dark py-2.5 sm:py-3'
            : 'bg-white dark:bg-[#140A0E] py-3 sm:py-3.5 border-b border-[#E9E1E3] dark:border-white/10'
        }`}>
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center justify-between gap-3 sm:gap-4">

              {/* Logo & Brand (Left) */}
              <Link
                to="/"
                onClick={handleLinkClick}
                className="flex items-center gap-2 sm:gap-3 group focus-visible:rounded-xl shrink-0 min-w-0"
                aria-label="CLIC Campus Homepage"
              >
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#D4AF37]/35 to-[#800020]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
                  <picture>
                    <source srcSet="/CLIClogo.webp" type="image/webp" />
                    <img
                      src="/CLIClogo.jpeg"
                      alt="CLIC Campus Crest"
                      width={48}
                      height={48}
                      fetchPriority="high"
                      decoding="async"
                      className="relative h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 object-cover rounded-full border-2 border-[#800020] dark:border-[#D4AF37] shadow-md p-0.5 bg-white transition-all duration-300 group-hover:scale-105 group-hover:border-[#D4AF37] shrink-0"
                    />
                  </picture>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-[#D4AF37] border-2 border-white dark:border-[#140A0E]" title="Institution Online" />
                </div>

                <div className="flex flex-col min-w-0">
                  <span className="text-base sm:text-lg font-black tracking-tight text-[#292329] dark:text-white group-hover:text-[#800020] dark:group-hover:text-[#D4AF37] transition-colors leading-tight font-sans whitespace-nowrap">
                    CLIC <span className="text-[#800020] dark:text-[#ECC0CB]">CAMPUS</span>
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.18em] text-[#6E636B] dark:text-slate-400 uppercase -mt-0.5 whitespace-nowrap">
                    Academic Hub • Akkaripattu
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav
                className="hidden xl:flex items-center flex-nowrap shrink-0 gap-1 xl:gap-1.5 bg-[#F8F5F2] dark:bg-white/[0.04] p-1.5 rounded-2xl border border-[#E9E1E3] dark:border-white/[0.08]"
                aria-label="Main Navigation"
              >
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`group/nav relative px-4 py-2 rounded-xl text-sm font-bold transition-all duration-250 inline-flex items-center justify-center whitespace-nowrap min-w-max select-none leading-none ${
                        isActive
                          ? 'text-white'
                          : 'text-[#800020] dark:text-[#F7E3E8] hover:text-[#5C0017] dark:hover:text-[#D4AF37] hover:bg-white dark:hover:bg-white/[0.07]'
                      }`}
                      style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}
                    >
                      <span className="relative z-10 whitespace-nowrap inline-block" style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>
                        {link.name}
                      </span>
                      {!isActive && (
                        <span
                          className="pointer-events-none absolute bottom-1 left-3 right-3 h-[2px] scale-x-0 group-hover/nav:scale-x-100 origin-center bg-[#D4AF37] rounded-full transition-transform duration-200"
                          aria-hidden="true"
                        />
                      )}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavPill"
                          className="absolute inset-0 bg-[#800020] rounded-xl shadow-sm border-b-2 border-[#D4AF37]"
                          style={{ boxShadow: '0 4px 12px -2px rgba(128, 0, 32, 0.35)' }}
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Desktop Action Buttons */}
              <div className="hidden xl:flex items-center shrink-0 gap-2 xl:gap-2.5">

                {/* Search Trigger */}
                <motion.button
                  onClick={() => setIsSearchOpen(true)}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#E9E1E3] dark:border-white/[0.1] bg-[#F8F5F2] dark:bg-white/[0.04] hover:border-[#D4AF37] text-[#292329] dark:text-slate-300 transition-all text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label="Search Courses"
                >
                  <Search className="h-4 w-4 text-[#800020] dark:text-[#D4AF37] shrink-0" />
                  <span className="whitespace-nowrap">Search Courses</span>
                  <kbd className="hidden 2xl:inline px-1.5 py-0.5 bg-white dark:bg-white/[0.06] border border-[#E9E1E3] dark:border-white/[0.08] rounded text-[10px] text-[#6E636B] font-mono">⌘K</kbd>
                </motion.button>

                {/* Theme Toggle */}
                <motion.button
                  onClick={toggleTheme}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl border border-[#E9E1E3] dark:border-white/[0.1] bg-white dark:bg-white/[0.04] hover:border-[#D4AF37] text-[#800020] dark:text-slate-300 transition-all duration-200 shrink-0 cursor-pointer"
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {isDark ? (
                    <Sun className="h-4 w-4 text-[#D4AF37]" />
                  ) : (
                    <Moon className="h-4 w-4 text-[#800020]" />
                  )}
                </motion.button>

                {/* CTA Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="shrink-0">
                  <Link
                    to="/contact"
                    className="relative overflow-hidden bg-[#800020] hover:bg-[#5C0017] text-white text-xs sm:text-sm font-bold px-4 xl:px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 group whitespace-nowrap shrink-0"
                    style={{ boxShadow: '0 4px 15px -3px rgba(128, 0, 32, 0.35)' }}
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <GraduationCap className="h-4 w-4 text-[#F5DC84] relative z-10 shrink-0" />
                    <span className="relative z-10 whitespace-nowrap">Inquire Now</span>
                    <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform relative z-10 shrink-0" />
                  </Link>
                </motion.div>
              </div>

              {/* Mobile / Tablet Controls (Up to xl breakpoint) */}
              <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden shrink-0">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  type="button"
                  className="hidden md:flex p-2.5 rounded-xl border border-[#E9E1E3] dark:border-white/[0.1] bg-[#F8F5F2] dark:bg-white/[0.04] hover:border-[#D4AF37] text-[#800020] dark:text-slate-300 transition-colors"
                  aria-label="Search"
                >
                  <Search className="h-4.5 w-4.5 text-[#800020] dark:text-[#D4AF37]" />
                </button>

                <button
                  onClick={toggleTheme}
                  type="button"
                  className="hidden sm:flex p-2.5 rounded-xl border border-[#E9E1E3] dark:border-white/[0.1] bg-[#F8F5F2] dark:bg-white/[0.04] hover:border-[#D4AF37] text-[#800020] dark:text-slate-300 transition-colors"
                  aria-label="Toggle Theme"
                >
                  {isDark ? <Sun className="h-4.5 w-4.5 text-[#D4AF37]" /> : <Moon className="h-4.5 w-4.5 text-[#800020]" />}
                </button>

                <button
                  onClick={() => setIsOpen(!isOpen)}
                  type="button"
                  className="p-2.5 rounded-xl border border-[#E9E1E3] dark:border-white/[0.12] bg-white dark:bg-white/[0.05] hover:border-[#800020] text-[#800020] dark:text-white transition-all shadow-xs cursor-pointer flex items-center justify-center shrink-0 min-w-[42px] min-h-[42px]"
                  aria-label={isOpen ? "Close main menu" : "Open main menu"}
                  aria-expanded={isOpen}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isOpen ? (
                      <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                        <X className="h-5 w-5 text-[#800020] dark:text-[#D4AF37]" />
                      </motion.div>
                    ) : (
                      <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                        <Menu className="h-5 w-5 text-[#800020] dark:text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. Mobile Slide-Down Drawer ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="xl:hidden border-t border-[#E9E1E3] dark:border-white/[0.08] bg-white dark:bg-[#140A0E] shadow-2xl shadow-black/10 overflow-hidden"
            >
              <div className="px-4 pt-3 pb-6 space-y-4 max-h-[82svh] overflow-y-auto">

                {/* Mobile Search & Theme Bar */}
                <div className="flex items-center gap-2">
                  <div
                    onClick={() => { setIsOpen(false); setIsSearchOpen(true); }}
                    className="flex-1 p-3 rounded-2xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/[0.08] flex items-center gap-2.5 text-[#6E636B] dark:text-slate-400 text-xs font-medium cursor-pointer hover:border-[#800020]/40 transition-colors"
                  >
                    <Search className="h-4 w-4 text-[#800020] dark:text-[#D4AF37] shrink-0" />
                    <span className="truncate">Search all courses...</span>
                  </div>

                  <button
                    onClick={toggleTheme}
                    type="button"
                    className="p-3 rounded-2xl border border-[#E9E1E3] dark:border-white/[0.08] bg-[#F8F5F2] dark:bg-white/[0.04] text-[#800020] dark:text-slate-200 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Toggle Theme"
                    title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  >
                    {isDark ? <Sun className="h-4.5 w-4.5 text-[#D4AF37]" /> : <Moon className="h-4.5 w-4.5 text-[#800020]" />}
                  </button>
                </div>

                {/* Mobile Nav Links */}
                <div className="space-y-1.5">
                  {navLinks.map((link, idx) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                      >
                        <Link
                          to={link.path}
                          onClick={handleLinkClick}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 ${
                            isActive
                              ? 'bg-[#800020] text-white shadow-sm border-l-4 border-[#D4AF37]'
                              : 'text-[#800020] dark:text-slate-200 hover:bg-[#F8F5F2] dark:hover:bg-white/[0.05] hover:text-[#5C0017]'
                          }`}
                        >
                          <span>{link.name}</span>
                          {isActive && <ChevronRight className="h-4 w-4 text-[#D4AF37]" />}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile CTA & Contact */}
                <div className="border-t border-[#E9E1E3] dark:border-white/[0.08] pt-4 space-y-3">
                  <Link
                    to="/contact"
                    onClick={handleLinkClick}
                    className="w-full bg-[#800020] hover:bg-[#5C0017] text-white text-center font-bold py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
                    <span>Inquire Now</span>
                  </Link>

                  <div className="p-4 rounded-2xl bg-[#F8F5F2] dark:bg-white/[0.03] border border-[#E9E1E3] dark:border-white/[0.06] text-center space-y-2">
                    <p className="text-[11px] text-[#6E636B] dark:text-slate-400">
                      Admissions Desk • Sagama Road, Akkaripattu
                    </p>
                    <div className="flex items-center justify-center gap-3">
                      <a href="tel:+94777635657" className="text-xs font-bold text-[#800020] dark:text-[#ECC0CB] hover:underline inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" /> 077 763 5657
                      </a>
                      <span className="text-[#D4AF37]">•</span>
                      <a href="https://wa.me/94777635657" target="_blank" rel="noopener noreferrer"
                        className="text-xs font-bold text-[#800020] dark:text-[#D4AF37] hover:underline">
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Course Search Modal */}
      <CourseSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
