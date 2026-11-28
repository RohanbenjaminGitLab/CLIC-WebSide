import { motion } from 'framer-motion';
import { Target, Compass, Award, Calendar, BookOpen, UserCheck, Zap, Sparkles, Quote } from 'lucide-react';
import CampusGallery from '../components/CampusGallery';

export default function About() {
  const milestones = [
    {
      year: '2012',
      title: 'Foundation Stone',
      desc: 'CLIC Campus was established with a singular focus: merging professional training with direct tech careers, launching with just 2 branches.',
      icon: Calendar,
    },
    {
      year: '2016',
      title: 'Global Accreditation Hub',
      desc: 'Formed elite partnerships with British and American standard educational bodies, expanding computing and engineering programs.',
      icon: Award,
    },
    {
      year: '2020',
      title: 'Advanced AI & Research Labs',
      desc: 'Inaugurated our multi-million dollar computing research centers and cloud labs, establishing state-of-the-art visual design clusters.',
      icon: BookOpen,
    },
    {
      year: '2023',
      title: 'Innovation Incubation Center',
      desc: 'Launched the Student Startup Fund, allowing students to prototype and seek corporate funding right within the campus incubation cells.',
      icon: Zap,
    },
    {
      year: '2026',
      title: 'CLIC Smart Campus Launch',
      desc: 'Completed our fully eco-friendly digital campus hosting 12,000+ national and international scholars in state-of-the-art premises.',
      icon: UserCheck,
    }
  ];

  return (
    <div className="w-full flex-grow pt-24 sm:pt-28 bg-white dark:bg-[#060912] transition-colors relative overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-brand-900/10 dark:bg-brand-950/20 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10 sm:py-14">

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="section-badge inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-brand dark:text-brand-300" />
              Our Legacy & Leadership
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]"
          >
            Shaping Leaders of <br />
            <span className="text-gradient-brand">Tomorrow</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-slate-500 dark:text-slate-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            CLIC Campus represents the pinnacle of modern academic instruction, combining intensive academic rigor with hands-on technical internships.
          </motion.p>
        </div>

        {/* 1. Vision & Mission Cards (Bento style) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-24 sm:mb-32">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="card-premium p-8 sm:p-10 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-brand/10 dark:bg-brand-950/30 blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
            <div>
              <div className="bg-gradient-to-br from-brand/10 to-brand/5 dark:from-brand-950/60 dark:to-brand-900/20 text-brand dark:text-brand-300 p-4 rounded-2xl w-fit mb-6 border border-brand/15 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <Target className="h-8 w-8" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand dark:text-brand-300 mb-1 block">Core Purpose</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mb-3">Our Mission</h3>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                🌟 To Inspire, Educate and Empower for a Brighter Future
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Student-First Focus</span>
              <span className="text-brand dark:text-brand-300 font-bold">Excellence</span>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="card-premium p-8 sm:p-10 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-brand/10 dark:bg-brand-950/30 blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
            <div>
              <div className="bg-gradient-to-br from-brand/10 to-brand/5 dark:from-brand-950/60 dark:to-brand-900/20 text-brand dark:text-brand-300 p-4 rounded-2xl w-fit mb-6 border border-brand/15 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <Compass className="h-8 w-8" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand dark:text-brand-300 mb-1 block">Long-term Ambition</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mb-3">Our Vision</h3>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                🎯 To Deliver Quality Education, Develop Practical Skills and Empower Every Learner to Succeed.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Global Standard</span>
              <span className="text-brand dark:text-brand-300 font-bold">Innovation</span>
            </div>
          </motion.div>
        </section>

        {/* 2. Principal/Director Message Section */}
        <section className="mb-24 sm:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-premium rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-600/10 dark:bg-brand-500/10 blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">

              {/* Image Column */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-800 rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500" />
                  <picture>
                    <source srcSet="/Sir.webp" type="image/webp" />
                    <img
                      src="/Sir.jpeg"
                      alt="Kurunathapillai Mahathevan - Managing Director, CLIC Campus"
                      width={256}
                      height={320}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="relative z-10 w-full max-w-[220px] sm:max-w-[270px] aspect-[4/5] object-cover rounded-2xl sm:rounded-3xl border-4 border-white dark:border-slate-800 shadow-2xl group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </picture>
                  <div className="absolute -bottom-3 -right-3 z-20 bg-gradient-to-r from-brand to-brand-800 text-white p-2.5 rounded-2xl shadow-xl border-2 border-white dark:border-slate-900">
                    <Quote className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Message Details Column */}
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-2">
                  <span className="section-badge">
                    Director's Address
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 dark:text-white leading-tight">
                    Welcome from our Managing Director
                  </h3>
                </div>
                <div className="relative pl-6 border-l-2 border-brand dark:border-brand-400">
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 italic leading-relaxed font-light">
                    "Welcome to the CLIC . Here at CLIC Campus, our singular focus is to craft a highly empowering academic ecosystem that matches modern industry workflows. We believe education must extend far beyond theoretical textbooks; our curriculum requires students to solve authentic problems, operate complex engineering cells, build software architectures, and participate in active industry projects."
                  </p>
                </div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-slate-950 dark:text-white">Kurunathapillai Mahathevan</h4>
                  <p className="text-xs text-brand dark:text-brand-300 font-semibold uppercase tracking-wider mt-0.5">
                    Managing Director, CLIC Campus
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. Historical Timeline Section */}
        <section className="mb-20 sm:mb-28">
          <div className="text-center max-w-xl mx-auto mb-14 sm:mb-20 space-y-3">
            <span className="section-badge">Milestone Timeline</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
              Institutional Journey
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed">
              Trace our developmental pathway from a local tech institute into a powerhouse smart campus.
            </p>
          </div>

          {/* Left-aligned timeline on mobile, centered two-column on md+ */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line: left edge on mobile, centered on md+ */}
            <div className="absolute top-0 bottom-0 left-4 md:left-1/2 w-0.5 bg-gradient-to-b from-brand via-brand-500 to-transparent md:-translate-x-1/2" />

            <div className="space-y-10 sm:space-y-12">
              {milestones.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`relative flex items-start gap-0 md:gap-0 ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Circle Pin Marker */}
                    <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 h-4 w-4 rounded-full bg-brand dark:bg-brand-400 border-4 border-white dark:border-slate-950 z-20 shadow-lg shadow-brand/40 shrink-0" />

                    {/* Mobile: full-width card offset from line | Desktop: half-width */}
                    <div className={`w-full pl-12 md:pl-0 md:w-1/2 ${
                      isEven ? 'md:pr-10 md:text-right' : 'md:pl-10'
                    }`}>
                      <div className="card-premium p-6 sm:p-7 relative group hover:border-brand/40 transition-all">
                        <div className={`flex items-center gap-2 mb-3 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                          <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-brand to-brand-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md shadow-brand/20">
                            {item.icon && <item.icon className="h-3.5 w-3.5" />}
                            {item.year}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-brand dark:group-hover:text-brand-300 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for the opposite side on desktop */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Campus Gallery Component */}
        <div id="campus-gallery" className="pt-8">
          <CampusGallery />
        </div>
      </div>
    </div>
  );
}
