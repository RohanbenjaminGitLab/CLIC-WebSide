import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Home, Briefcase, Users, Award, Compass, CheckCircle, ChevronRight, X, Clock, MapPin, Sparkles } from 'lucide-react';

export default function Services() {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedTab, setSelectedTab] = useState('All');

  const categories = ['All', 'Academic & Career', 'Living & Facilities', 'Financial & Wellness'];

  const servicesList = [
    {
      id: 'campus-library',
      category: 'Academic & Career',
      title: '24/7 Digital & Physical Library',
      shortDesc: 'Access over 250,000 physical volumes, digital journal subscriptions, quiet pods, and high-speed research workbenches.',
      fullDesc: 'Our campus library serves as the intellectual hub of CLIC. Equipped with silent study zones, collaborative group rooms, automated loan kiosks, and instant access to IEEE, ACM, and Springer journals.',
      icon: BookOpen,
      timing: 'Open 24 Hours / 7 Days',
      location: 'Central Academic Block, Floor 2 & 3',
      features: [
        'High-Speed Wi-Fi & Desktop Terminal Stations',
        'Private Collaborative Meeting Pods',
        'Direct Access to International E-Journal Databases',
        'Automated RFID Book Reservation Kiosks'
      ]
    },
    {
      id: 'student-hostel',
      category: 'Living & Facilities',
      title: 'Student Hostel & Residence',
      shortDesc: 'Modern, fully furnished single and shared living quarters with 24/7 security, climate control, and on-site dining halls.',
      fullDesc: 'CLIC Residence Halls provide a safe, vibrant living community just 2 minutes from lecture rooms. Features climate-controlled rooms, weekly housekeeping, high-speed fiber internet, and nutritious meal plans.',
      icon: Home,
      timing: '24/7 Security & Warden Desk',
      location: 'South Campus Quadrangle',
      features: [
        'Air-Conditioned Single & Double En-Suite Rooms',
        'Balanced Multi-Cuisine Dining Facilities',
        'Laundry & Recreation Lounge Complexes',
        '24/7 Biometric Access & CCTV Monitoring'
      ]
    },
    {
      id: 'career-placement',
      category: 'Academic & Career',
      title: 'Career & Placement Cell',
      shortDesc: 'Dedicated career advisors offering resume optimization, mock interviews, portfolio reviews, and top tier corporate placement drives.',
      fullDesc: 'Our placement cell bridges scholars directly with leading global tech companies, finance enterprises, and research institutions. Benefit from personal career roadmaps and exclusive campus recruiting days.',
      icon: Briefcase,
      timing: 'Mon – Fri: 09:00 AM – 05:00 PM',
      location: 'Student Innovation Center, Hall A',
      features: [
        'One-on-One Technical Mock Interviews',
        'Resume & LinkedIn Profile Audits',
        'Exclusive Campus Placement Drives',
        'Corporate Internship Matching Portal'
      ]
    },
    {
      id: 'student-counseling',
      category: 'Financial & Wellness',
      title: 'Academic Advising & Support',
      shortDesc: 'Personalized course planning, confidential mental health counseling, and peer tutoring networks to foster student success.',
      fullDesc: 'We believe student wellbeing is foundational to academic excellence. Our accredited counselors and academic advisors guide students through degree mapping, stress management, and peer study groups.',
      icon: Users,
      timing: 'Mon – Sat: 08:30 AM – 06:00 PM',
      location: 'Wellness & Student Support Suite',
      features: [
        'Confidential Mental Health & Wellness Sessions',
        'Peer-to-Peer Academic Tutoring Network',
        'Credit Load & Graduation Path Counseling',
        'Accessibility & Learning Accommodations'
      ]
    },
    {
      id: 'scholarships-grants',
      category: 'Financial & Wellness',
      title: 'Scholarships & Financial Grants',
      shortDesc: 'Merit-based tuition waivers up to 50%, need-based grants, research fellowships, and flexible semester payment plans.',
      fullDesc: 'CLIC Campus is committed to ensuring high-quality education remains accessible. We offer merit scholarships for high achievers, need-based financial aid, and on-campus work-study assistantships.',
      icon: Award,
      timing: 'Mon – Fri: 09:00 AM – 04:30 PM',
      location: 'Administration Wing, Office 104',
      features: [
        'Merit Scholarships (Up to 50% Tuition Waiver)',
        'Need-Based Emergency Financial Assistance',
        'On-Campus Student Work-Study Positions',
        'Flexible Semester Installment Payment Plans'
      ]
    },
    {
      id: 'campus-clubs',
      category: 'Living & Facilities',
      title: 'Clubs, Sports & Campus Life',
      shortDesc: 'Vibrant student clubs including Robotics Society, Debate Union, Sports Leagues, Music Ensembles, and Annual Tech Fests.',
      fullDesc: 'Engage beyond the classroom! Join over 20+ active student clubs, participate in inter-university robotics tournaments, train in our indoor sports arena, and organize campus cultural festivals.',
      icon: Compass,
      timing: 'Mon – Sun: 07:00 AM – 10:00 PM',
      location: 'Student Activity Complex & Sports Arena',
      features: [
        '20+ Recognized Student Clubs & Societies',
        'Indoor Sports Complex & Fitness Gym',
        'Annual National Hackathons & Tech Expos',
        'Cultural Art, Drama, & Music Ensembles'
      ]
    }
  ];

  const filteredServices = servicesList.filter((service) => 
    selectedTab === 'All' || service.category === selectedTab
  );

  return (
    <div className="w-full flex-grow pt-24 sm:pt-28 bg-white dark:bg-[#140A0E] transition-colors relative overflow-hidden">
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
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              Campus Life & Welfare
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#800020] dark:text-white leading-[1.15]"
          >
            Comprehensive <br />
            <span className="text-[#A83250] dark:text-[#E8CC6B]">Student Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-[#292329]/80 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            We provide a world-class supportive ecosystem covering 24/7 library archives, comfortable residence halls, career placement centers, and wellness counseling.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedTab(cat)}
              className={`text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                selectedTab === cat
                  ? 'bg-[#800020] border-[#D4AF37]/50 text-white shadow-md scale-105'
                  : 'bg-white dark:bg-[#1C1015] border-[#E9E1E3] dark:border-white/10 text-[#800020] dark:text-slate-300 hover:border-[#D4AF37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid (Bento style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <AnimatePresence>
            {filteredServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6 }}
                  className="card-premium rounded-3xl group flex flex-col justify-between overflow-hidden"
                >
                  <div className="p-8 space-y-5">
                    {/* Icon & Category Tag */}
                    <div className="flex items-center justify-between">
                      <div className="bg-[#FDF6F7] dark:bg-[#800020]/30 text-[#800020] dark:text-[#D4AF37] p-4 rounded-2xl group-hover:bg-[#800020] group-hover:text-white transition-colors duration-300 border border-[#E9E1E3] dark:border-white/10 shadow-xs">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="text-[10px] font-bold text-[#800020] bg-[#FDF6F7] dark:bg-[#800020]/25 dark:text-[#ECC0CB] border border-[#E9E1E3] dark:border-[#D4AF37]/30 px-3 py-1 rounded-full uppercase tracking-wider">
                        {service.category}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-[#800020] dark:text-white group-hover:text-[#5C0017] dark:group-hover:text-[#D4AF37] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#292329]/80 dark:text-slate-300 font-normal leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    {/* Quick Specs */}
                    <div className="space-y-2 pt-3 border-t border-[#E9E1E3] dark:border-white/10">
                      <div className="flex items-center gap-2 text-xs text-[#6E636B] dark:text-slate-400">
                        <Clock className="h-3.5 w-3.5 text-[#800020] dark:text-[#D4AF37] shrink-0" />
                        <span>{service.timing}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#6E636B] dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-[#800020] dark:text-[#D4AF37] shrink-0" />
                        <span>{service.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="border-t border-[#E9E1E3] dark:border-white/10 px-8 py-4 bg-[#F8F5F2]/70 dark:bg-white/[0.02] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#6E636B] dark:text-slate-400">
                      Available to all scholars
                    </span>
                    <button
                      onClick={() => setActiveModal(service)}
                      className="text-xs font-bold text-[#800020] dark:text-[#D4AF37] flex items-center gap-1 hover:gap-1.5 transition-all group/btn cursor-pointer"
                    >
                      <span>View Details</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Quick Inquiry Callout Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#800020] via-[#6E001B] to-[#470012] border border-[#D4AF37]/40 text-white p-8 sm:p-12 lg:p-14 shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[#F5DC84] text-xs font-bold uppercase tracking-widest bg-white/10 border border-[#D4AF37]/30 px-4 py-1.5 rounded-full">
              Student Helpdesk
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">Need Help or Service Assistance?</h3>
            <p className="text-sm sm:text-base text-[#F7E3E8]/90 font-light leading-relaxed">
              Our Student Support Helpdesk is available daily to answer questions regarding hostel allocations, library access cards, scholarship waivers, and career counseling slots.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/contact"
                className="bg-white hover:bg-[#F8F5F2] text-[#800020] font-bold px-6 py-3.5 rounded-xl shadow-md transition-all text-sm"
              >
                Contact Student Helpdesk
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:py-10 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 border border-slate-200 dark:border-slate-800 overflow-hidden my-auto"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 p-2.5 rounded-xl transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-6 max-h-[75vh] sm:max-h-[80vh] overflow-y-auto pr-1">
                <div className="flex items-center gap-3">
                  <div className="bg-brand/10 dark:bg-brand-950/60 text-brand dark:text-brand-300 p-3.5 rounded-2xl border border-brand/20">
                    {(() => {
                      const ModalIcon = activeModal.icon;
                      return <ModalIcon className="h-6 w-6" />;
                    })()}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-brand uppercase tracking-wider block">
                      {activeModal.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                      {activeModal.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                  {activeModal.fullDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-brand shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Hours</span>
                      <span className="text-xs font-semibold text-slate-950 dark:text-white">{activeModal.timing}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-brand shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Location</span>
                      <span className="text-xs font-semibold text-slate-950 dark:text-white">{activeModal.location}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Key Service Amenities</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeModal.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                        <CheckCircle className="h-4 w-4 text-brand shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-6 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    Close Window
                  </button>
                  <Link
                    to="/contact"
                    onClick={() => setActiveModal(null)}
                    className="btn-primary text-xs flex items-center gap-1"
                  >
                    <span>Inquire About This Service</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
