import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAMPUS_LOCATION } from '../config/location';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email address is required.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const footerLinks = {
    academics: {
      title: 'Academic Programs',
      items: [
        { name: 'School of IT', path: '/courses?dept=IT' },
        { name: 'School of English', path: '/courses?dept=English' },
        { name: 'Graphic Designing', path: '/courses?dept=Graphic%20Designing' },
        { name: 'Web Designing', path: '/courses?dept=Web%20Designing' },
        { name: 'Office Package', path: '/courses?dept=Office%20Package' },
        { name: 'Sinhala Language', path: '/courses?dept=Sinhala' },
        { name: 'Special Combo Offers', path: '/courses#course-offers' },
      ]
    },
    services: {
      title: 'Campus Life & Facilities',
      items: [
        { name: 'Computer Research Lab', path: '/services' },
        { name: 'Student Career & Support', path: '/services' },
        { name: 'Academic Advising', path: '/services' },
        { name: 'Scholarships & Subsidies', path: '/services' },
        { name: 'Campus Photo Gallery', path: '/about' },
      ]
    },
    company: {
      title: 'Our Institution',
      items: [
        { name: 'About CLIC Campus', path: '/about' },
        { name: 'Our Academic Staff', path: '/staff' },
        { name: 'Course Catalog & Fees', path: '/courses' },
        { name: 'Admissions Inquiry', path: '/contact' },
        { name: 'Location & Map', path: '/contact' },
      ]
    }
  };

  // Custom inline SVG social icons for compilation resilience
  const socialIcons = [
    {
      label: 'Facebook',
      color: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
      href: 'https://www.facebook.com/share/1M8Gy6r3mX/',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    },
    {
      label: 'WhatsApp',
      color: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
      href: 'https://wa.me/94777635657',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      )
    },
    {
      label: 'Instagram',
      color: 'hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-transparent',
      href: 'https://www.instagram.com/cliccampus/',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    {
      label: 'YouTube',
      color: 'hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]',
      href: 'https://www.youtube.com/@ClicCampus',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    },
    {
      label: 'TikTok',
      color: 'hover:bg-black hover:text-white hover:border-black',
      href: 'https://www.tiktok.com/@cliccampus',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.83-4.47V8.9a8.18 8.18 0 0 0 4.78 1.52V6.97a4.85 4.85 0 0 1-.84-.28z" />
        </svg>
      )
    },
    {
      label: 'LinkedIn',
      color: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
      href: 'https://www.linkedin.com/company/clic-campus/',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
    },
    {
      label: 'Twitter',
      color: 'hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2]',
      href: 'https://x.com/cliccampus',
      renderIcon: () => (
        <svg className="w-4 h-4 pointer-events-none" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      )
    }
  ];

  return (
    <footer className="relative z-10 bg-gradient-to-b from-[#5C0017] via-[#470012] to-[#32000D] text-[#F7E3E8]/90 border-t-2 border-[#D4AF37]/40 transition-colors pt-16 sm:pt-20 pb-8 overflow-hidden">
      {/* Subtle Champagne Gold top accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#800020]/30 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Primary Footer Grid */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-12">

          {/* Brand Info Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-max">
              <div className="bg-white p-1.5 rounded-2xl shadow-lg shadow-black/20 group-hover:scale-105 transition-all duration-300 border border-[#D4AF37]/50">
                <img src="/clic-campus-logo.webp" alt="Official CLIC Campus logo" width="48" height="48" loading="lazy" decoding="async" className="h-12 w-12 object-contain rounded-xl" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-[#F5DC84] transition-colors">
                  CLIC <span className="text-[#D4AF37]">CAMPUS</span>
                </span>
                <p className="text-[10px] text-[#ECC0CB] font-semibold tracking-widest uppercase -mt-0.5">
                  Future Academic Hub
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#F7E3E8]/80 max-w-sm leading-relaxed font-light">
              Empowering leaders, inventors, and digital architects of tomorrow. Join CLIC Campus to explore advanced, globally-recognized courses designed for real-world excellence.
            </p>

            {/* Social Grid */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {socialIcons.map(({ renderIcon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 flex items-center justify-center bg-white/10 border border-white/15 text-white rounded-xl transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-lg touch-manipulation cursor-pointer ${color}`}
                  aria-label={label}
                  title={label}
                >
                  {renderIcon()}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Columns */}
          {Object.keys(footerLinks).map((key) => {
            const group = footerLinks[key];
            return (
              <div key={key} className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  {group.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.path}
                        className="text-[#F7E3E8]/80 hover:text-white flex items-center gap-1 group/link transition-colors duration-200"
                      >
                        <span className="group-hover/link:translate-x-1 transition-transform duration-200">{item.name}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover/link:opacity-100 group-hover/link:text-[#D4AF37] transition-all duration-200" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Newsletter Block & Location Details */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-10">
        <div className="rounded-3xl bg-[#3D000F]/85 backdrop-blur-xl border border-[#D4AF37]/25 p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center relative z-10">

            {/* Newsletter Text */}
            <div className="lg:col-span-1 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5DC84] bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-3 py-1 rounded-full inline-block">
                Stay Updated
              </span>
              <h4 className="text-lg sm:text-xl font-bold text-white">Subscribe to our newsletter</h4>
              <p className="text-xs sm:text-sm text-[#F7E3E8]/80 font-light leading-relaxed">
                Get the latest course releases, campus events and scholarship news.
              </p>
            </div>

            {/* Subscription Form */}
            <div className="lg:col-span-1">
              <form onSubmit={handleSubscribe} className="relative group">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white text-[#292329] placeholder-[#7A6F77] border border-[#E9E1E3] rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 transition-all pr-14"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#800020] hover:bg-[#5C0017] text-white px-4 rounded-xl transition-all duration-300 flex items-center justify-center shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="h-4 w-4 text-[#F5DC84]" />
                </button>
              </form>
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-xs text-rose-200 mt-2 font-medium"
                  >
                    {error}
                  </motion.p>
                )}
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-xs text-[#F5DC84] mt-2 font-medium"
                  >
                    Thank you! You have subscribed successfully.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Contact Block */}
            <div className="lg:col-span-1 flex flex-col gap-3 text-xs text-[#F7E3E8]/85 lg:items-end md:justify-between">
              <div className="flex items-center gap-2.5">
                <a
                  href={CAMPUS_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors group/loc"
                >
                  <div className="p-1.5 rounded-lg bg-white/10 border border-white/15 text-[#D4AF37] shrink-0 group-hover/loc:bg-[#D4AF37] group-hover/loc:text-[#292329] transition-colors">
                    <MapPin className="h-3.5 w-3.5" />
                  </div>
                  <span className="truncate max-w-[240px]">CLIC Campus, Sagama Road, Akkaripattu</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/15 text-[#D4AF37] shrink-0">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <a href="tel:+94777635657" className="hover:text-white transition-colors font-medium">+94 77 763 5657 (Campus Hotline)</a>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/15 text-[#D4AF37] shrink-0">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <a href="mailto:cliccampusinfo@gmail.com" className="hover:text-white transition-colors font-medium">cliccampusinfo@gmail.com</a>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-white/10 border border-white/15 text-[#F5DC84] shrink-0">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </div>
                <a href="https://wa.me/94777635657" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5DC84] transition-colors font-medium">+94 77 763 5657 (WhatsApp)</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-4 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 text-xs text-slate-500 font-medium">

          {/* Left Column: Copyright & Links */}
          <div className="flex flex-col gap-4 order-2 md:order-1 w-full md:w-auto text-center md:text-left">
            <p>
              © {new Date().getFullYear()} CLIC Campus Management System. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Sitemap</a>
            </div>
          </div>

          {/* Right Column: Developer Profile */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end w-full md:w-auto">
            <div className="group relative mt-2 flex w-max flex-col items-center">

              {/* Ambient Glow */}
              <div
                className="
        absolute -inset-8 -z-10
        rounded-full
        bg-[#8F173D]/20
        blur-3xl
        opacity-0
        transition-all duration-700
        group-hover:opacity-100
      "
              />

              {/* Developer Image Area */}
              <div
                className="
        relative
        animate-[float_4s_ease-in-out_infinite]
      "
              >

                {/* Rotating Gradient Ring */}
                <div
                  className="
          absolute -inset-[5px]
          rounded-full
          bg-[conic-gradient(from_0deg,#8F173D,transparent,#8F173D)]
          opacity-70
          transition-all duration-700
          group-hover:rotate-180
          group-hover:opacity-100
        "
                />

                {/* Inner Ring */}
                <div
                  className="
          absolute -inset-[2px]
          rounded-full
          bg-slate-900
        "
                />

                {/* Image */}
                <div
                  className="
          relative
          h-32 w-32
          sm:h-36 sm:w-36
          overflow-hidden
          rounded-full
          border-2 border-white/90
          bg-slate-900
          shadow-[0_8px_30px_rgba(0,0,0,0.25)]
          transition-all duration-500
          ease-out
          group-hover:scale-105
          group-hover:shadow-[0_15px_45px_rgba(143,23,61,0.45)]
        "
                >
                  <picture>
                    <source srcSet="/rohan.webp" type="image/webp" />
                    <img
                      src="/rohan.jpg"
                      alt="S. Rohan Benjamin"
                      loading="lazy"
                      decoding="async"
                      width="56"
                      height="56"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://ui-avatars.com/api/?name=S+Rohan+Benjamin&background=8F173D&color=fff";
                      }}
                      className="
              h-full w-full
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-110
            "
                    />
                  </picture>

                  {/* Image Dark Overlay */}
                  <div
                    className="
            absolute inset-0
            rounded-full
            bg-gradient-to-t
            from-[#8F173D]/20
            via-transparent
            to-white/10
            opacity-60
          "
                  />

                  {/* Shine Sweep */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
                    <div
                      className="
              absolute
              -left-[130%]
              top-[-20%]
              h-[140%]
              w-[45%]
              rotate-[25deg]
              bg-gradient-to-r
              from-transparent
              via-white/50
              to-transparent
              transition-all
              duration-1000
              ease-out
              group-hover:left-[140%]
            "
                    />
                  </div>
                </div>

                {/* Floating Status Indicator */}
                <div
                  className="
          absolute
          bottom-1
          right-1
          flex
          h-5
          w-5
          items-center
          justify-center
          rounded-full
          border-2
          border-white
          bg-[#8F173D]
          shadow-[0_0_15px_rgba(143,23,61,0.7)]
          transition-all
          duration-300
          group-hover:scale-125
        "
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                </div>

                {/* Small Decorative Dot */}
                <span
                  className="
          absolute
          -right-3
          top-5
          h-2
          w-2
          rounded-full
          bg-[#8F173D]
          shadow-[0_0_12px_rgba(143,23,61,0.8)]
          transition-all duration-500
          group-hover:-right-5
        "
                />

                {/* Small Decorative Dot */}
                <span
                  className="
          absolute
          -left-3
          bottom-7
          h-1.5
          w-1.5
          rounded-full
          bg-white
          opacity-70
          transition-all duration-500
          group-hover:-left-5
        "
                />
              </div>

              {/* Developer Information */}
              <div className="mt-4 flex flex-col items-center text-center">

                {/* Developer Badge */}
                <div
                  className="
          mb-1.5
          rounded-full
          border border-white/10
          bg-white/5
          px-3
          py-1
          backdrop-blur-md
          transition-all duration-300
          group-hover:border-[#8F173D]/40
          group-hover:bg-[#8F173D]/10
        "
                >
                  <span
                    className="
            text-[8px]
            font-semibold
            uppercase
            tracking-[0.28em]
            text-slate-300
          "
                  >
                    SoftWare Developer
                  </span>
                </div>

                {/* Name */}
                <span
                  className="
          text-base
          font-bold
          tracking-wide
          text-white
          transition-all
          duration-300
          group-hover:text-[#8F173D]
          group-hover:tracking-wider
        "
                >
                  S. Rohan Benjamin
                </span>

                {/* Description */}
                <span
                  className="
          mt-1
          max-w-[220px]
          text-[10px]
          font-medium
          leading-relaxed
          text-slate-300
          transition-all
          duration-300
          group-hover:text-slate-200
        "
                >
                  Designed & Developed with Dedication
                </span>

                {/* Mini Line */}
                <div
                  className="
          mt-2
          h-[2px]
          w-8
          rounded-full
          bg-[#8F173D]
          transition-all
          duration-500
          group-hover:w-16
        "
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
