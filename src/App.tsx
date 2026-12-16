import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Portfolio } from "./pages/Portfolio";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Admin } from "./pages/Admin";
import { BrandGuidelines } from "./pages/BrandGuidelines";
import { Outreach } from "./pages/Outreach";
import { SeoPage } from "./pages/SeoPage";
import React, { useEffect } from "react";
import { cn, updateMetaTags } from "./lib/utils";

// ScrollToTop component to ensure pages start at the top on navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  
  let bgClass = 'bg-background text-foreground';
  let title = 'Gipping Studios | Web Design & Development';
  let description = 'We design and build professional, affordable websites that help local businesses stand out, win trust, and grow.';
  let ogDescription = 'Professional website design and development for local businesses.';
  
  switch(location.pathname) {
    case '/':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'Gipping Studios | Web Design & Development';
      description = 'We design and build professional, affordable websites that help local businesses stand out, win trust, and grow.';
      ogDescription = 'Professional website design and development for local businesses.';
      break;
    case '/services':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'Our Packages | Gipping Studios';
      break;
    case '/portfolio':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'Portfolio | Gipping Studios';
      break;
    case '/about':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'About Us | Gipping Studios';
      break;
    case '/contact':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'Contact | Gipping Studios';
      break;
    case '/admin':
      bgClass = 'bg-slate-100 text-brand-navy';
      title = 'Admin Dashboard | Gipping Studios';
      break;
    case '/brand':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'Brand Guidelines | Gipping Studios';
      break;
    case '/outreach':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'Outreach Email Generator | Gipping Studios';
      break;
    case '/seo':
      bgClass = 'bg-brand-bg text-brand-navy';
      title = 'SEO Meta Generator | Gipping Studios';
      break;
    default:
      break;
  }

  useEffect(() => {
    updateMetaTags(title, description, location.pathname, ogDescription);
  }, [title, description, ogDescription, location.pathname]);

  return (
    <div className={cn("min-h-screen flex flex-col font-sans transition-colors duration-500", bgClass)}>
      {children}
    </div>
  );
}

function AnimatedMain() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="flex-grow flex flex-col"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/brand" element={<BrandGuidelines />} />
          <Route path="/outreach" element={<Outreach />} />
          <Route path="/seo" element={<SeoPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <PageWrapper>
        <Header />
        <AnimatedMain />
        <Footer />
      </PageWrapper>
    </Router>
  );
}
