import { useCallback, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/navbar';
import HeroSection from './components/herosection';
import HomeOverviewSection from './components/HomeOverviewSection';
import PageBanner from './components/PageBanner';
import PracticeSection from './components/PracticeSection';
import IndustriesSection from './components/IndustriesSection';
import TaxToolsSection from './components/TaxToolsSection';
import TaxCalendarSection from './components/TaxCalendarSection';
import AboutAndWhySection from './components/AboutAndWhySection';
import WorkflowAndFaqSection from './components/WorkflowAndFaqSection';
import CareersSection from './components/CareersSection';
import ContactSection from './components/ContactSection';
import BookConsultationSection from './components/BookConsultationSection';
import Footer from './components/Footer';
import { FIRM_INFO } from './data/firmData';

const PAGE_TITLES = {
  '/': `${FIRM_INFO.name} | Chartered Accountants & Financial Advisors`,
  '/about': `About Us | ${FIRM_INFO.name}`,
  '/services': `Services | ${FIRM_INFO.name}`,
  '/tax-tools': `Tax Tools & Calculators | ${FIRM_INFO.name}`,
  '/tax-calendar': `Statutory Tax Calendar 2025 | ${FIRM_INFO.name}`,
  '/careers': `Careers & Articleship | ${FIRM_INFO.name}`,
  '/contact': `Contact Us | ${FIRM_INFO.name}`,
  '/book-consultation': `Book Consultation | ${FIRM_INFO.name}`,
};

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return PAGE_TITLES[clean] ? clean : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [selectedServiceCategory, setSelectedServiceCategory] = useState('all');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath] ?? PAGE_TITLES['/'];
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((path) => {
    const target = normalizePath(path);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
    requestAnimationFrame(() => {
      document.getElementById('main-heading')?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <>
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        onSelectServiceCategory={setSelectedServiceCategory}
      />

      <main id="main-content">
        {currentPath === '/' && (
          <>
            <HeroSection onNavigate={navigateTo} />
            <PracticeSection
              selectedCategory={selectedServiceCategory}
              onSelectCategory={setSelectedServiceCategory}
            />
            <AboutAndWhySection showAboutDetails={false} />
            <WorkflowAndFaqSection showProcessTabs={false} showFaq={true} />
            <IndustriesSection />
            <HomeOverviewSection onNavigate={navigateTo} />
          </>
        )}

        {currentPath === '/about' && (
          <>
            <PageBanner
              eyebrow="About The Practice"
              title="Institutional Rigor, ICAI Ethics & Sector Depth"
              lead={`Led by ${FIRM_INFO.founder} (${FIRM_INFO.qualifications}), bridging statutory complexity and commercial clarity for startups, MSMEs, enterprises, NGOs, and NRIs.`}
            />
            <AboutAndWhySection showAboutDetails={true} />
            <IndustriesSection />
            <WorkflowAndFaqSection showProcessTabs={false} showFaq={true} />
          </>
        )}

        {currentPath === '/services' && (
          <>
            <PageBanner
              eyebrow="Practice Verticals"
              title="Comprehensive Chartered Accountancy Services"
              lead="Nine specialized verticals spanning Direct Taxation, GST Reconciliations, Statutory Audits, Corporate MCA Compliance, NRI Certification, and Virtual CFO Advisory."
            />
            <PracticeSection
              selectedCategory={selectedServiceCategory}
              onSelectCategory={setSelectedServiceCategory}
            />
            <WorkflowAndFaqSection showProcessTabs={true} showFaq={false} />
          </>
        )}

        {currentPath === '/tax-tools' && (
          <>
            <PageBanner
              eyebrow="Interactive Calculators"
              title="Income Tax, GST & HRA Planning Tools"
              lead="Evaluate Old vs. New Tax Regimes, split CGST/SGST/IGST, and compute Section 10(13A) HRA exemptions."
            />
            <TaxToolsSection />
          </>
        )}

        {currentPath === '/tax-calendar' && (
          <>
            <PageBanner
              eyebrow="Compliance Tracker"
              title="Statutory Tax Due Date Calendar 2025"
              lead="Monthly, quarterly, and annual statutory deadlines under the Income Tax Act, CGST Act, TDS/TCS rules, and Companies Act (ROC)."
            />
            <TaxCalendarSection />
          </>
        )}

        {currentPath === '/careers' && (
          <>
            <PageBanner
              eyebrow="Join Our Team"
              title="Careers & CA Articleship Trainees"
              lead="Structured professional training and advisory roles across audit, direct taxation, GST, and corporate governance."
            />
            <CareersSection />
          </>
        )}

        {currentPath === '/contact' && (
          <>
            <PageBanner
              eyebrow="Get In Touch"
              title="Contact Our Pune Advisory Office"
              lead="Reach our Chartered Accountancy desk in-person, by phone, or through secure virtual sessions."
            />
            <ContactSection />
          </>
        )}

        {currentPath === '/book-consultation' && (
          <>
            <PageBanner
              eyebrow="Appointment Desk"
              title="Book a Consultation with CA Vinay Waykar & Associates"
              lead="Schedule a dedicated case review in-person, over telephone, or via Google Meet / Zoom."
            />
            <BookConsultationSection />
          </>
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectServiceCategory={setSelectedServiceCategory}
      />

      <a
        className="whatsapp-fab"
        href={FIRM_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
      </a>
    </>
  );
}
