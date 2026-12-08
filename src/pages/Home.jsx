import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Award,
  Users,
  CheckCircle,
  GraduationCap,
  Star,
  Search,
  Clock,
  ChevronRight,
  Sparkles,
  Laptop,
  MapPin,
  BadgePercent
} from 'lucide-react';
import { courses, schoolsData } from '../data/coursesData';
import CampusLocationSection from '../components/CampusLocationSection';

// Animated counter hook
function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = parseInt(target.replace(/\D/g, ''));
    if (isNaN(end)) { setCount(target); return; }
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start + (target.includes('+') ? '+' : target.includes('%') ? '%' : ''));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return { count, ref };
}

// Section animation wrapper
function FadeInSection({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stat card with counter
function StatCard({ stat, idx }) {
  const { count, ref } = useCounter(stat.value);
  return (
    <div
      ref={ref}
      className={`text-center space-y-2 px-2 py-1 ${idx < 3 ? 'lg:border-r lg:border-[#E9E1E3] dark:lg:border-white/10' : ''
        }`}
    >
      <span className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#800020] dark:text-[#ECC0CB] block tracking-tight">
        {count || stat.value}
      </span>
      <h3 className="text-xs sm:text-sm font-bold text-[#292329] dark:text-white uppercase tracking-wider">
        {stat.label}
      </h3>
      <p className="text-[11px] sm:text-xs text-[#6E636B] dark:text-slate-400 font-medium">
        {stat.desc}
      </p>
    </div>
  );
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();

  const stats = [
    { value: '16+', label: 'Successful Batches', desc: 'Guiding students to meet the demands of the Job Market' },
    { value: '6+', label: 'Specialized Diplomas', desc: 'IT, Web & Gripic Design,English & Other Languages' },
    { value: '13', label: 'Combo Discount Offers', desc: 'Save up to Rs. 25,000/= on bundles' },
    { value: '100%', label: 'Hands-on Lab Training', desc: 'Practical computing & multimedia lab' },
  ];

  const benefits = [
    {
      title: 'State-of-the-Art Computer Lab',
      desc: 'High-performance desktop workstations equipped with modern development tools, Microsoft Office suites, and Adobe Creative Cloud software.',
      icon: Laptop
    },
    {
      title: 'Industry-Experienced Faculty',
      desc: 'Learn directly from active software developers, experienced English lecturers, and multimedia practitioners focused on real-world competence.',
      icon: Users
    },
    {
      title: 'Practical, Job-Ready Curriculum',
      desc: 'Our modular syllabuses prioritize authentic business communication, coding projects, and portfolio creation over dry theory.',
      icon: Award
    },
    {
      title: 'Flexible Schedules & Subsidies',
      desc: 'Full-time, part-time, and weekend batches tailored to school leavers and working professionals, complemented by special combination discounts.',
      icon: CheckCircle
    }
  ];

  const testimonials = [
    {
      name: 'M. Rimzan',
      role: 'Diploma in IT & Web Designing Graduate',
      quote: 'The hands-on computer lab training at CLIC Campus transformed my career path. Learning web development and MS Office under experienced lecturers gave me the exact skills needed to build modern applications with confidence.'
    },
    {
      name: 'F. Aamina',
      role: 'Diploma in English Alumna',
      quote: 'Enrolling in the English program at CLIC Campus drastically improved my spoken fluency, public speaking, and corporate email writing. The personal feedback from the lecturers made all the difference in my interviews.'
    },
    {
      name: 'K. Sangeeth',
      role: 'Smart Combo (English + IT) Scholar',
      quote: 'Taking the Smart Combo offer was the best academic decision I made. I saved Rs. 22,000 on tuition and gained dual mastery in digital computing and professional English in just 3 months.'
    }
  ];

  const campusHighlights = [
    {
      id: 'highlight-01',
      title: 'Annual Academic Awarding Ceremony',
      date: 'Recent Milestone',
      category: 'Academic Milestone',
      image: '/gallery/awarding/Avarding.webp',
      desc: 'Celebrating the academic excellence and diploma achievements of our graduating scholars across English, IT, and Graphic Design disciplines.'
    },
    {
      id: 'highlight-02',
      title: 'Specialized Tech & Computing Seminars',
      date: 'Campus Life',
      category: 'Workshops',
      image: '/gallery/seminars/Students.webp',
      desc: 'Interactive workshop sessions guiding students through real-world software workflows, coding practices, and document design architectures.'
    },
    {
      id: 'highlight-03',
      title: 'Community & Cultural Celebrations',
      date: 'Student Engagement',
      category: 'Campus Culture',
      image: '/gallery/special-days/Pongal.webp',
      desc: 'Fostering cultural unity, teamwork, and student bonding through vibrant campus celebrations and leadership-building activities.'
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/courses?q=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      navigate('/courses');
    }
  };

  return (
    <div className="w-full flex-grow pt-14 sm:pt-16">

      {/* ══════════════════════════════════════════════════════
          1. PREMIUM HERO SECTION — Maroon, White & Champagne Gold
      ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[620px] lg:min-h-[690px] w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F8F5F2] to-[#F8F5F2] dark:from-[#140A0E] dark:via-[#1A0D12] dark:to-[#140A0E] border-b border-[#E9E1E3] dark:border-white/[0.06] pt-16 sm:pt-20 pb-20 sm:pb-24">

        {/* Subtle Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.45] dark:opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(128,0,32,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(128,0,32,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px'
          }}
        />

        {/* Subtle Warm Glows */}
        <div className="absolute -top-24 right-10 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-5xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#800020]/[0.05] blur-5xl pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10 sm:py-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Academic Headline, Search & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center sm:text-left">

              {/* Status pill */}
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white dark:bg-[#1C1015] border border-[#E9E1E3] dark:border-white/10 shadow-xs px-4 py-1.5 rounded-full text-[#800020] dark:text-[#ECC0CB] text-xs sm:text-sm font-bold tracking-wide w-fit mx-auto sm:mx-0"
              >
                <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
                <span>Admissions Open for 2026 Academic Intake</span>
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="space-y-3"
              >
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#800020] dark:text-white leading-[1.12] font-sans">
                  Empowering Minds, <br />
                  <span className="text-[#A83250] dark:text-[#E8CC6B]">
                    Building Real Futures
                  </span>
                </h1>
                <div className="h-1 w-24 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#D4AF37]/60 to-transparent mx-auto sm:mx-0" />
              </motion.div>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-base md:text-lg text-[#292329]/85 dark:text-slate-300 max-w-2xl leading-relaxed font-normal mx-auto sm:mx-0"
              >
                Welcome to CLIC Campus — Akkaripattu's premier academic center for industry-aligned professional diplomas in Information Technology, English Communication, Graphic Design, Web Technologies, and Office Administration.
              </motion.p>

              {/* Live Course Search */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="pt-1"
              >
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="bg-white dark:bg-[#1C1015] p-2 rounded-2xl shadow-lg shadow-[#800020]/[0.07] border border-[#E9E1E3] dark:border-white/10 flex flex-col sm:flex-row items-center gap-2 max-w-2xl"
                >
                  <div className="flex items-center gap-3 px-3 py-2 w-full flex-grow">
                    <Search className="h-5 w-5 text-[#800020] dark:text-[#D4AF37] shrink-0" />
                    <input
                      type="text"
                      placeholder="Search courses, e.g. IT, English, Graphic Design..."
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      className="w-full bg-transparent text-[#292329] dark:text-white placeholder-[#7A6F77] text-sm outline-none font-medium"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto bg-[#800020] hover:bg-[#5C0017] text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-xs sm:text-sm shrink-0 cursor-pointer"
                  >
                    <span>Search Courses</span>
                    <ArrowRight className="h-4 w-4 text-[#F5DC84]" />
                  </motion.button>
                </form>

                {/* Quick Filter Tags */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-3 text-xs">
                  <span className="font-bold text-[#292329] dark:text-slate-300">Popular:</span>
                  {[
                    { name: 'Diploma in IT', dept: 'IT' },
                    { name: 'Diploma in English', dept: 'English' },
                    { name: 'Graphic Designing', dept: 'Graphic Designing' },
                    { name: 'Web Designing', dept: 'Web Designing' },
                    { name: 'Smart Combo Offers', dept: 'Combo' }
                  ].map((item) => (
                    <motion.button
                      key={item.name}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        if (item.dept === 'Combo') {
                          navigate('/courses#course-offers');
                        } else {
                          navigate(`/courses?dept=${encodeURIComponent(item.dept)}`);
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-white dark:bg-[#1C1015] hover:bg-[#FDF6F7] border border-[#E9E1E3] dark:border-white/10 hover:border-[#D4AF37] text-[#800020] dark:text-[#ECC0CB] transition-all text-[11px] font-semibold cursor-pointer"
                    >
                      {item.name}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36 }}
                className="flex flex-col sm:flex-row items-center gap-3.5 pt-2"
              >
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                  <Link
                    to="/courses"
                    className="btn-primary w-full sm:w-auto text-center px-7 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm group"
                  >
                    <span className="relative">Browse All Courses</span>
                    <ChevronRight className="h-4 w-4 text-[#F5DC84] group-hover:translate-x-1 transition-transform relative" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                  <Link
                    to="/contact"
                    className="btn-secondary w-full sm:w-auto text-center px-7 py-3.5 rounded-xl text-sm flex items-center justify-center gap-2"
                  >
                    <span>Admissions Inquiry</span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Refined Institutional Visual Presentation */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
                {/* Champagne Gold decorative corner accents */}
                <div className="absolute -top-3 -right-3 w-20 h-20 border-t-2 border-r-2 border-[#D4AF37] rounded-tr-3xl pointer-events-none" />
                <div className="absolute -bottom-3 -left-3 w-20 h-20 border-b-2 border-l-2 border-[#D4AF37] rounded-bl-3xl pointer-events-none" />

                <div className="relative bg-white dark:bg-[#1C1015] border border-[#E9E1E3] dark:border-white/10 rounded-3xl p-4 sm:p-5 shadow-xl shadow-[#800020]/10 space-y-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8F5F2] border border-[#E9E1E3] dark:border-white/10">
                    <picture className="w-full h-full block">
                      <source srcSet="/CLIClogo.webp" type="image/webp" />
                      <img
                        src="/CLIClogo.jpeg"
                        alt="CLIC Campus Building and Academic Facility"
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        width={640}
                        height={480}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5C0017]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5DC84] block">
                          CLIC Campus • Akkaripattu
                        </span>
                        <span className="text-xs sm:text-sm font-bold">
                          Academic Excellence Since 2020
                        </span>
                      </div>
                      <span className="h-8 w-8 rounded-xl bg-white/15 backdrop-blur-sm border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                        <Award className="h-4 w-4 text-[#F5DC84]" />
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-center">
                    <div className="rounded-xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/10 py-2.5 px-3">
                      <span className="text-sm sm:text-base font-black text-[#800020] dark:text-[#ECC0CB] block">6+ Diplomas</span>
                      <span className="text-[10px] font-semibold text-[#6E636B] dark:text-slate-400">IT &amp; Languages</span>
                    </div>
                    <div className="rounded-xl bg-[#F8F5F2] dark:bg-white/[0.04] border border-[#E9E1E3] dark:border-white/10 py-2.5 px-3">
                      <span className="text-sm sm:text-base font-black text-[#800020] dark:text-[#ECC0CB] block">100% Practical</span>
                      <span className="text-[10px] font-semibold text-[#6E636B] dark:text-slate-400">Modern Lab Training</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          2. FLOATING STATS CARD — Clean Pure White Institutional Card
      ══════════════════════════════════════════════════════ */}
      <section className="relative z-20 -mt-10 sm:-mt-14 max-w-7xl 2xl:max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border-t-2 border-t-[#D4AF37]"
        >
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, idx) => (
              <StatCard key={stat.label} stat={stat} idx={idx} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          3. INSTITUTIONAL INTRODUCTION
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#140A0E] transition-colors">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">

            {/* Visual Column */}
            <FadeInSection className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E9E1E3] dark:border-white/10 group">
                <picture className="w-full h-full block">
                  <source srcSet="/CLIClogo.webp" type="image/webp" />
                  <img
                    src="/CLIClogo.jpeg"
                    alt="CLIC Campus Awarding Ceremony"
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={600}
                    className="w-full h-full aspect-[4/4] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D000F]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5DC84] bg-[#800020]/80 border border-[#D4AF37]/40 px-2.5 py-1 rounded-full backdrop-blur-md">
                    Academic Heritage
                  </span>
                  <h4 className="text-base sm:text-lg font-bold mt-1.5">Celebrating Student Achievement</h4>
                  <p className="text-xs text-[#F7E3E8]/90 font-light">Equipping youth with practical skills for regional &amp; national careers.</p>
                </div>
              </div>

              {/* Float Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 bg-[#800020] text-white p-4 sm:p-5 rounded-2xl shadow-xl border-2 border-[#D4AF37] hidden sm:block"
              >
                <span className="text-2xl font-black block text-[#F5DC84]">Est. 2020</span>
                <span className="text-[11px] font-semibold text-white/90 uppercase tracking-wider">Over a Decade of Trust</span>
              </motion.div>
            </FadeInSection>

            {/* Text Column */}
            <FadeInSection delay={0.15} className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="section-badge">
                  About Our Institution
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white leading-tight">
                  Welcome to <span className="text-[#A83250] dark:text-[#E8CC6B]">CLIC Campus</span>
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[#292329] dark:text-slate-200">
                  To Deliver Quality Education, Develop Practical Skills and Empower Every Learner to Succeed.
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#292329]/80 dark:text-slate-300 leading-relaxed font-normal">
                Located on Sagama Road in Akkaripattu, CLIC Campus is dedicated to bridging the divide between academic qualifications and modern employment demands. Through our specialized schools in Information Technology, English Language, Creative Graphic Design, and Office Administration, students receive intensive hands-on lab training under experienced faculty.
              </p>

              {/* Pillars grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  '100% Practical Computer Lab Sessions',
                  'Recognized Diploma Certifications',
                  'Individual Guidance by Experienced Lecturers',
                  'Affordable Fees & Special Combo Discounts',
                  'Flexible Full-Time & Weekend Batches',
                  'Dedicated Admissions & Career Counseling'
                ].map((pillar) => (
                  <motion.div
                    key={pillar}
                    whileHover={{ x: 3 }}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#292329] dark:text-slate-200"
                  >
                    <div className="h-5 w-5 rounded-full bg-[#FDF6F7] dark:bg-[#800020]/30 border border-[#E9E1E3] dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <CheckCircle className="h-3.5 w-3.5 text-[#800020] dark:text-[#D4AF37]" />
                    </div>
                    <span>{pillar}</span>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#800020] dark:text-[#D4AF37] hover:text-[#5C0017] group transition-colors"
                >
                  <span>Learn more about our legacy and leadership</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          4. ACADEMIC SCHOOLS & DEPARTMENTS
      ══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-[#F8F5F2] dark:bg-[#1A0D12] border-y border-[#E9E1E3] dark:border-white/[0.06] transition-colors">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

          <FadeInSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-3 max-w-2xl">
                <span className="section-badge">Academic Faculties</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white">
                  Our Schools & Departments
                </h2>
                <p className="text-sm text-[#292329]/75 dark:text-slate-300 font-normal">
                  Explore specialized academic divisions designed to develop targeted expertise and career readiness.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#800020] dark:text-[#D4AF37] hover:underline shrink-0 group"
              >
                <span>Explore All Academic Programs</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </FadeInSection>

          {/* Schools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {schoolsData.map((school, idx) => (
              <motion.div
                key={school.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="card-premium flex flex-col justify-between group"
              >
                <div>
                  {/* School Image */}
                  <div className="relative h-48 overflow-hidden bg-[#F8F5F2] dark:bg-[#140A0E] rounded-t-2xl">
                    <picture className="w-full h-full block">
                      <source srcSet={school.image} type="image/webp" />
                      <img
                        src={school.image}
                        alt={school.name}
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={192}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D000F]/90 via-[#3D000F]/25 to-transparent" />
                    <div className="absolute top-3.5 right-3.5">
                      <span className="text-[10px] font-bold text-white bg-[#800020]/90 border border-[#D4AF37]/40 backdrop-blur-md px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {school.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-[10px] font-bold text-[#F5DC84] uppercase tracking-widest block">
                        {school.code} • {school.courseCount} Program{school.courseCount > 1 ? 's' : ''} Available
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">{school.name}</h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-[#292329]/80 dark:text-slate-300 leading-relaxed font-normal line-clamp-3">
                      {school.description}
                    </p>
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-[#6E636B] dark:text-slate-400 uppercase tracking-widest block">
                        Key Career Outcomes:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {school.careerOutlooks.slice(0, 3).map((career) => (
                          <span
                            key={career}
                            className="text-[11px] font-medium text-[#800020] dark:text-[#ECC0CB] bg-[#F8F5F2] dark:bg-white/[0.06] border border-[#E9E1E3] dark:border-white/10 px-2.5 py-0.5 rounded-lg"
                          >
                            {career}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 sm:px-6 py-4 border-t border-[#E9E1E3] dark:border-white/[0.06] bg-[#F8F5F2]/60 dark:bg-white/[0.02] rounded-b-2xl flex items-center justify-between">
                  <span className="text-xs text-[#6E636B] dark:text-slate-400 font-medium">
                    Lead: <strong className="text-[#292329] dark:text-white">{school.headOfDept}</strong>
                  </span>
                  <Link
                    to={`/courses?dept=${encodeURIComponent(school.dept)}`}
                    className="text-xs font-bold text-[#800020] dark:text-[#D4AF37] hover:text-[#5C0017] flex items-center gap-1 group/btn"
                  >
                    <span>View Courses</span>
                    <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          5. FEATURED DIPLOMA PROGRAMS
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#140A0E] transition-colors">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

          <FadeInSection>
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="section-badge">Flagship Qualifications</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white">
                Featured Diploma Programs
              </h2>
              <p className="text-sm sm:text-base text-[#292329]/75 dark:text-slate-300 font-normal">
                Explore our core diploma credentials designed for immediate employment and career enhancement.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {courses.slice(0, 6).map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="card-premium flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#F8F5F2] dark:bg-[#1C1015] rounded-t-2xl">
                    <picture className="w-full h-full block">
                      {course.thumbnail.endsWith('.webp') && course.fallbackThumbnail && (
                        <source srcSet={course.thumbnail} type="image/webp" />
                      )}
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={192}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D000F]/85 via-[#3D000F]/20 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#800020] bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full uppercase tracking-wider border border-[#E9E1E3]">
                        {course.dept}
                      </span>
                      <span className="text-[10px] font-bold text-white bg-[#800020]/90 border border-[#D4AF37]/40 backdrop-blur-md px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {course.level}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-xs text-white/90 font-medium flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#F5DC84]" />
                        {course.duration}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3.5">
                    <h3 className="text-lg font-bold text-[#800020] dark:text-white leading-snug group-hover:text-[#5C0017] dark:group-hover:text-[#D4AF37] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#292329]/80 dark:text-slate-300 leading-relaxed font-normal line-clamp-3">
                      {course.desc}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold text-[#6E636B] dark:text-slate-400 uppercase tracking-widest block">
                        Core Syllabus Modules:
                      </span>
                      <div className="space-y-1">
                        {course.syllabus.slice(0, 2).map((item, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-xs text-[#292329] dark:text-slate-300">
                            <CheckCircle className="h-3 w-3 text-[#800020] dark:text-[#D4AF37] shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#E9E1E3] dark:border-white/[0.06] bg-[#F8F5F2]/70 dark:bg-white/[0.02] rounded-b-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#6E636B] dark:text-slate-400 uppercase tracking-widest block">Tuition Fee</span>
                    <span className="text-sm font-extrabold text-[#800020] dark:text-white">{course.fees}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/contact?course=${encodeURIComponent(course.title)}`}
                      className="bg-[#800020] hover:bg-[#5C0017] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-xs"
                    >
                      Inquire
                    </Link>
                    <Link
                      to={`/courses?highlight=${course.id}`}
                      className="bg-white dark:bg-transparent border border-[#800020] dark:border-[#D4AF37]/50 hover:bg-[#FDF6F7] text-[#800020] dark:text-[#ECC0CB] text-xs font-semibold px-3 py-2 rounded-xl transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <FadeInSection delay={0.1} className="text-center mt-12">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/courses"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm"
              >
                <span>Explore Complete Course Catalog & Syllabuses</span>
                <ArrowRight className="h-4 w-4 text-[#F5DC84]" />
              </Link>
            </motion.div>
          </FadeInSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          6. COMBO OFFERS PREMIUM BANNER
      ══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#800020] via-[#6E001B] to-[#4A0013] text-white relative overflow-hidden">
        {/* Ambient blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-5xl pointer-events-none animate-blob" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#A83250]/25 blur-5xl pointer-events-none animate-blob animation-delay-2000" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <FadeInSection className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-[#F5DC84] text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-[#D4AF37]/30">
                <BadgePercent className="h-4 w-4 text-[#D4AF37]" />
                Special Combination Discounts
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Save Up To <span className="text-[#F5DC84]">Rs. 25,000/=</span> With Dual &amp; Triple Combos
              </h2>
              <p className="text-sm sm:text-base text-[#F7E3E8]/90 font-light leading-relaxed max-w-xl">
                Maximize your employment potential by bundling high-demand courses together. Enroll in English + IT for just <strong>Rs. 28,000/=</strong> (Saving Rs. 22,000), or master English, IT &amp; Sinhala together with our all-rounder triple bundle.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/courses#course-offers"
                    className="bg-[#D4AF37] hover:bg-[#E8CC6B] text-[#292329] font-extrabold px-7 py-3.5 rounded-2xl shadow-lg transition-all text-sm flex items-center justify-center gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>View All 13 Combo Offers</span>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/contact?course=Smart%20Combo%20(English%20%2B%20IT)"
                    className="bg-white/10 hover:bg-white/20 border border-white/30 hover:border-[#D4AF37] text-white font-semibold px-6 py-3.5 rounded-2xl transition-all text-sm flex items-center justify-center backdrop-blur-sm"
                  >
                    Inquire Smart Combo
                  </Link>
                </motion.div>
              </div>
            </FadeInSection>

            {/* Combo Card Feature */}
            <FadeInSection delay={0.15} className="lg:col-span-5">
              <div className="bg-white text-[#292329] border-2 border-[#D4AF37]/50 rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-[#D4AF37] text-[#292329] px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular Combo
                  </span>
                  <span className="text-xs text-[#800020] font-bold">2026 Intake</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#800020]">English + IT Smart Combo</h3>
                  <p className="text-xs text-[#6E636B] mt-1">Dual diploma credential covering corporate English fluency &amp; computer technology.</p>
                </div>

                <div className="bg-[#F8F5F2] rounded-2xl p-4 border border-[#E9E1E3] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#6E636B]">
                    <span>Individual Total Fee:</span>
                    <span className="line-through">Rs. 50,000/=</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#A83250] font-bold">
                    <span>Combo Discount Savings:</span>
                    <span>− Rs. 22,000/=</span>
                  </div>
                  <div className="border-t border-[#E9E1E3] pt-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#292329] uppercase tracking-wider">Final Combo Tuition:</span>
                    <span className="text-xl font-black text-[#800020]">Rs. 28,000/=</span>
                  </div>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/contact?course=English%20%2B%20IT%20Smart%20Combo"
                    className="btn-primary w-full py-3.5 rounded-xl text-center block text-xs uppercase tracking-wider"
                  >
                    <span className="relative">Enroll In Smart Combo Now</span>
                  </Link>
                </motion.div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          7. WHY CHOOSE US — BENTO GRID BENEFITS
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#F8F5F2] dark:bg-[#1A0D12] border-b border-[#E9E1E3] dark:border-white/[0.06] transition-colors">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

          <FadeInSection>
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="section-badge">Institutional Advantage</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white">
                Why Study at CLIC Campus?
              </h2>
              <p className="text-sm sm:text-base text-[#292329]/75 dark:text-slate-300 font-normal">
                We stand apart through our commitment to practical exposure, industry-relevant curriculum, and personalized student mentoring.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-premium p-7 sm:p-8 flex items-start gap-5 group"
              >
                <div className="bg-[#FDF6F7] dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] border border-[#E9E1E3] dark:border-white/10 p-4 rounded-2xl group-hover:bg-[#800020] group-hover:text-white group-hover:border-[#D4AF37] transition-all duration-400 shrink-0">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-base sm:text-lg font-bold text-[#800020] dark:text-white group-hover:text-[#5C0017] dark:group-hover:text-[#D4AF37] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#292329]/80 dark:text-slate-300 leading-relaxed font-normal">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          8. CAMPUS HIGHLIGHTS
      ══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#140A0E] border-b border-[#E9E1E3] dark:border-white/[0.06] transition-colors">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

          <FadeInSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-3 max-w-2xl">
                <span className="section-badge">Campus Life & Milestones</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white">
                  Latest Highlights & Events
                </h2>
                <p className="text-sm text-[#292329]/75 dark:text-slate-300 font-normal">
                  Discover authentic student life, award ceremonies, academic seminars, and community service at CLIC Campus.
                </p>
              </div>
              <Link to="/about#campus-gallery" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#800020] dark:text-[#D4AF37] hover:underline shrink-0 group">
                <span>View Full Campus Photo Gallery</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {campusHighlights.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-premium flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#F8F5F2] dark:bg-[#1C1015] rounded-t-2xl">
                    <picture className="w-full h-full block">
                      <source srcSet={item.image} type="image/webp" />
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={208}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D000F]/80 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold text-white bg-[#800020]/90 border border-[#D4AF37]/40 backdrop-blur-md px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <span className="text-[11px] font-semibold text-[#A83250] dark:text-[#D4AF37] block">{item.date}</span>
                    <h3 className="text-base sm:text-lg font-bold text-[#800020] dark:text-white group-hover:text-[#5C0017] dark:group-hover:text-[#D4AF37] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#292329]/80 dark:text-slate-300 font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-3.5 border-t border-[#E9E1E3] dark:border-white/[0.06] bg-[#F8F5F2]/60 dark:bg-white/[0.02] rounded-b-2xl">
                  <Link
                    to="/about#campus-gallery"
                    className="text-xs font-bold text-[#800020] dark:text-[#D4AF37] hover:text-[#5C0017] flex items-center gap-1 group/btn"
                  >
                    <span>Read Campus Story</span>
                    <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          8B. FIND OUR CAMPUS — INTERACTIVE GOOGLE MAPS LOCATION
      ══════════════════════════════════════════════════════ */}
      <CampusLocationSection />

      {/* ══════════════════════════════════════════════════════
          9. TESTIMONIALS — Premium Slider
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#140A0E] transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeInSection>
            <div className="text-center mb-14 space-y-3">
              <span className="section-badge">Student Experiences</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#800020] dark:text-white">
                What Our Scholars Say
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <div className="relative card-premium p-6 sm:p-10 md:p-12 min-h-[260px] sm:min-h-[280px] flex flex-col justify-between">

              {/* Ambient quote mark */}
              <div className="absolute top-6 left-6 text-[#800020]/10 dark:text-[#D4AF37]/15 text-8xl font-serif select-none pointer-events-none leading-none" aria-hidden="true">
                "
              </div>

              {/* Champagne Gold accent line */}
              <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

              <div className="relative z-10 flex-grow flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-5 w-full"
                  >
                    <p className="text-sm sm:text-base md:text-lg text-[#292329] dark:text-slate-200 italic leading-relaxed font-normal">
                      "{testimonials[currentSlide].quote}"
                    </p>

                    <div className="border-l-2 border-[#D4AF37] pl-3.5 space-y-0.5">
                      <h4 className="text-sm sm:text-base font-bold text-[#800020] dark:text-white">
                        {testimonials[currentSlide].name}
                      </h4>
                      <p className="text-xs text-[#A83250] dark:text-[#D4AF37] font-semibold">
                        {testimonials[currentSlide].role}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center justify-between border-t border-[#E9E1E3] dark:border-white/[0.06] pt-5 mt-7">
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="text-xs font-bold text-[#292329] dark:text-slate-300 ml-1.5">5.0 Star Rating</span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Dot indicators */}
                  <div className="flex gap-1.5 mr-2">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${i === currentSlide ? 'w-5 bg-[#800020] dark:bg-[#D4AF37]' : 'w-1.5 bg-[#E9E1E3] dark:bg-white/20'
                          }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={prevSlide}
                    className="p-2.5 rounded-xl border border-[#E9E1E3] dark:border-white/10 hover:border-[#800020] hover:bg-[#FDF6F7] dark:hover:bg-white/10 text-[#800020] dark:text-slate-200 transition-colors cursor-pointer"
                    aria-label="Previous Slide"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={nextSlide}
                    className="p-2.5 rounded-xl border border-[#E9E1E3] dark:border-white/10 hover:border-[#800020] hover:bg-[#FDF6F7] dark:hover:bg-white/10 text-[#800020] dark:text-slate-200 transition-colors cursor-pointer"
                    aria-label="Next Slide"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          10. CTA — PREMIUM ADMISSIONS BANNER
      ══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#800020] via-[#6E001B] to-[#470012] text-white relative overflow-hidden border-t border-[#D4AF37]/30">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#D4AF37]/15 blur-5xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#5C0017]/60 blur-5xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <FadeInSection>
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-[#F5DC84] text-xs font-semibold backdrop-blur-md border border-[#D4AF37]/35">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Akkaripattu Campus • Sagama Road</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mt-4">
              Ready to Begin Your Educational Journey?
            </h2>

            <p className="text-sm sm:text-base text-[#F7E3E8] max-w-xl mx-auto font-light leading-relaxed mt-4">
              Our admissions specialists are ready to guide you through course selection, syllabus details, and flexible installment plans. Get in touch with us today.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3.5 justify-center items-center">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="relative overflow-hidden w-full sm:w-auto bg-white hover:bg-[#F8F5F2] text-[#800020] text-center font-bold px-8 py-4 rounded-2xl shadow-xl border border-[#D4AF37]/50 transition-all duration-300 text-sm inline-flex items-center justify-center"
                >
                  <span>Submit an Admissions Inquiry</span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <a
                  href="tel:+94777635657"
                  className="w-full sm:w-auto border border-white/40 hover:bg-white/10 hover:border-[#D4AF37] text-white text-center font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-sm backdrop-blur-sm inline-flex items-center justify-center"
                >
                  Call Campus Hotline: 077 763 5657
                </a>
              </motion.div>
            </div>
          </FadeInSection>
        </div>
      </section>

    </div>
  );
}
