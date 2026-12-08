import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Staff = lazy(() => import('../pages/Staff'));
const Courses = lazy(() => import('../pages/Courses'));
const Services = lazy(() => import('../pages/Services'));
const Contact = lazy(() => import('../pages/Contact'));

function PageLoader() {
  return (
    <div className="flex-grow min-h-[60vh] flex flex-col items-center justify-center p-8">
      <div className="relative flex flex-col items-center gap-6">
        {/* Animated rings */}
        <div className="relative">
          <motion.div
            className="h-16 w-16 rounded-full border-2 border-brand/10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-0 h-16 w-16 rounded-full border-2 border-brand/20"
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-brand animate-spin" />
          <div className="absolute inset-5 rounded-full bg-brand/10 flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-brand animate-pulse" />
          </div>
        </div>

        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.25em] animate-pulse">
          Loading Campus Hub...
        </p>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        {/* Dynamic Fallback to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
