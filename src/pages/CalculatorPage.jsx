import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import ServiceHeader from '../components/ServiceHeader';
import ServiceFooter from '../components/ServiceFooter';
import RelatedLinksNetwork from '../components/RelatedLinksNetwork';
import RoiCalculator from '../components/RoiCalculator';
import ConsultationModal from '../components/ConsultationModal';
import ScrollProgress from '../components/UI/ScrollProgress';
import CursorGlow from '../components/UI/CursorGlow';
import { SITE_CONFIG, FAQS } from '../data';

export default function CalculatorPage() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    initialData: null,
  });

  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const REVEAL_SELECTOR = '.reveal-up, .reveal-left, .reveal-right, .reveal-scale';

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    const observeNew = (root) => {
      root.querySelectorAll(REVEAL_SELECTOR).forEach(el => revealObserver.observe(el));
    };
    observeNew(document);

    const mutationObserver = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) {
            if (node.matches && node.matches(REVEAL_SELECTOR)) {
              revealObserver.observe(node);
            }
            observeNew(node);
          }
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      delete window.__lenis;
      cancelAnimationFrame(rafId);
      lenis.destroy();
      revealObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (window.__lenis) {
      if (modalState.isOpen) {
        window.__lenis.stop();
      } else {
        window.__lenis.start();
      }
    }
  }, [modalState.isOpen]);

  const handleOpenConsultation = (initialData = null) => {
    setModalState({
      isOpen: true,
      initialData,
    });
  };

  const handleCloseModal = () => {
    setModalState({
      isOpen: false,
      initialData: null,
    });
  };

  const faqs = FAQS.calculator;

  return (
    <div className="font-sans antialiased text-[#111827] bg-[#F8FAFC] selection:bg-[#0F9D58] selection:text-white min-h-screen flex flex-col justify-between">
      <ScrollProgress />
      <CursorGlow />

      {/* ── HEADER / NAVIGATION ── */}
      <ServiceHeader currentService="calculator" onOpenConsultation={() => handleOpenConsultation({ source: 'Calculator Page Header' })} />

      {/* ── MAIN CONTENT ── */}
      <main id="main-content" className="flex-grow pt-20 sm:pt-24">
        {/* HERO TITLE SECTION */}
        <section className="bg-gradient-to-b from-[#0B132B] via-[#0F172A] to-[#F8FAFC] pt-12 pb-8 sm:pt-16 sm:pb-12 px-4 sm:px-6 lg:px-8 text-center text-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F9D58]/20 border border-[#00BFA6]/30 text-[#00BFA6] text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-[#00BFA6] animate-pulse" />
              2026 Solar Sizing & Pricing Engine
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
              Solar Panel Cost & ROI Calculator India (2026 kW Sizing Tool)
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Estimate your recommended system capacity (kW), turnkey project costs, monthly electricity bill savings, and ROI payback period in 30 seconds.
            </p>
          </div>
        </section>

        {/* ── INTERACTIVE CALCULATOR ENGINE ── */}
        <section className="-mt-6 sm:-mt-8 relative z-20">
          <RoiCalculator onDownloadReport={(data) => handleOpenConsultation(data)} />
        </section>

        {/* ── TECHNICAL DEFINITIONS & CONCEPTS SECTION ── */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F9D58] bg-[#0F9D58]/10 px-3 py-1 rounded-full">
              Solar Knowledge & Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] mt-3 mb-4">
              Key Technical Definitions & Sizing Concepts
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Understanding these core parameters helps you choose the most cost-effective solar setup for your residential home, factory, or commercial building.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Solar ROI & Payback */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#0F9D58]/10 text-[#0F9D58] flex items-center justify-center font-black text-lg mb-4">
                ROI
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">Solar ROI & Payback Period</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Solar Return on Investment (ROI) measures your annual electricity cost savings against the net setup cost. With central subsidies, typical residential payback is achieved in <strong>2.5 to 3.5 years</strong>, after which solar power is 100% free for 25+ years.
              </p>
            </div>

            {/* Card 2: DCR Solar Panels */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-black text-lg mb-4">
                DCR
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">DCR Panels & "Give It Up"</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                <strong>Domestic Content Requirement (DCR)</strong> panels are made in India with indigenous cells & modules, required for PM Surya Ghar subsidies up to ₹78,000. Want imported modules? The official "Give It Up" option lets you install them with full net metering.
              </p>
            </div>

            {/* Card 3: Non-DCR Panels */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-black text-lg mb-4">
                NDCR
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">Non-DCR Panels (C&I Commercial)</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Non-DCR panels utilize imported cells offering high-efficiency TOPCon technology at a lower capital cost. They are ideal for commercial and industrial buildings claiming <strong>40% accelerated depreciation</strong> tax savings.
              </p>
            </div>

            {/* Card 4: Single-Phase (1PH) vs Three-Phase (3PH) */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-black text-lg mb-4">
                PH
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">1-Phase vs 3-Phase Systems</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Single-phase (1PH) inverters are used for residential setups up to 4–5 kW. Three-phase (3PH) inverters are required for plants 5 kW and above, commercial establishments, and sites with high inductive loads (large ACs, pumps).
              </p>
            </div>

            {/* Card 5: Net Metering */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-black text-lg mb-4">
                NET
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">Net Metering & Fast Approvals</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Records imported and exported solar units. Under updated rules, systems up to <strong>10 kW enjoy fast-track feasibility</strong> within 7–15 days, with annual banking settlement in March, and Virtual / Group Net Metering support.
              </p>
            </div>

            {/* Card 6: Shadow-Free Rooftop Area */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-black text-lg mb-4">
                AREA
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">Roof Area Sizing Formula</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Standard Mono PERC / TOPCon panels require approx. <strong>64 to 70 sq. ft.</strong> of shadow-free rooftop area per 1 kW (2 solar panels). A standard 3 kW residential setup requires roughly 192 to 210 sq. ft.
              </p>
            </div>
          </div>
        </section>

        {/* ── PM SURYA GHAR SUBSIDY MATRIX TABLE ── */}
        <section className="py-12 sm:py-16 bg-white border-y border-gray-200 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F9D58] bg-[#0F9D58]/10 px-3 py-1 rounded-full">
                System Sizing & Pricing Matrix
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-3">
                Solar System Sizing, Estimated Cost & Financial ROI Matrix
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Typical turnkey installation cost, monthly energy production, and estimated payback period across system sizes.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B132B] text-white text-xs sm:text-sm">
                    <th className="py-3.5 px-4 font-bold">System Size (kW)</th>
                    <th className="py-3.5 px-4 font-bold">Monthly Units (kWh)</th>
                    <th className="py-3.5 px-4 font-bold">Est. Turnkey Cost</th>
                    <th className="py-3.5 px-4 font-bold">Net Cost (After Subsidy)</th>
                    <th className="py-3.5 px-4 font-bold text-right">Est. Payback & ROI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                  <tr className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#111827]"><span>1kW System</span></td>
                    <td className="py-3 px-4">~120 – 140 Units/mo</td>
                    <td className="py-3 px-4">₹65,000 – ₹75,000</td>
                    <td className="py-3 px-4 font-bold text-[#0F9D58]">₹35,000 – ₹45,000</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">~2.5 Yrs (~₹14k/yr)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors bg-green-50/30">
                    <td className="py-3 px-4 font-semibold text-[#111827]"><span>2kW System</span></td>
                    <td className="py-3 px-4">~240 – 280 Units/mo</td>
                    <td className="py-3 px-4">₹1,25,000 – ₹1,40,000</td>
                    <td className="py-3 px-4 font-bold text-[#0F9D58]">₹65,000 – ₹80,000</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">~2.3 Yrs (~₹28k/yr)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors bg-emerald-50/40">
                    <td className="py-3 px-4 font-semibold text-[#111827]"><span>3kW System (Sweet Spot)</span></td>
                    <td className="py-3 px-4">~360 – 420 Units/mo</td>
                    <td className="py-3 px-4">₹1,80,000 – ₹1,95,000</td>
                    <td className="py-3 px-4 font-bold text-[#0F9D58]">₹1,02,000 – ₹1,17,000</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">~2.2 Yrs (~₹45k/yr)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#111827]">5 kW System (Standard Home)</td>
                    <td className="py-3 px-4">~600 – 700 Units/mo</td>
                    <td className="py-3 px-4">₹2,75,000 – ₹2,95,000</td>
                    <td className="py-3 px-4 font-bold text-[#0F9D58]">₹1,97,000 – ₹2,17,000</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">~2.6 Yrs (~₹72k/yr)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#111827]">10 kW System (Large Villa)</td>
                    <td className="py-3 px-4">~1,200 – 1,400 Units/mo</td>
                    <td className="py-3 px-4">₹5,10,000 – ₹5,40,000</td>
                    <td className="py-3 px-4 font-bold text-[#0F9D58]">₹4,32,000 – ₹4,62,000</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">~2.8 Yrs (~₹1.4L/yr)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors bg-blue-50/30">
                    <td className="py-3 px-4 font-semibold text-[#111827]">Commercial & Industrial (25kW+)</td>
                    <td className="py-3 px-4">3,000+ Units/mo</td>
                    <td className="py-3 px-4">Custom Turnkey Quote</td>
                    <td className="py-3 px-4 font-bold text-blue-600">40% Tax Depreciation</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">~3.0 Yrs (Accelerated ROI)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-gray-500 text-center mt-4">
              Looking for official central government scheme rules, eligibility documents, and JVVNL portal guidelines? Visit our{' '}
              <a href="/pm-surya-ghar-yojana" className="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">
                PM Surya Ghar Muft Bijli Yojana Rajasthan Guide
              </a>.
            </p>
          </div>
        </section>

        {/* ── FAQ SECTION ── */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F9D58] bg-[#0F9D58]/10 px-3 py-1 rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-3">
              Solar ROI Calculator FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#111827] hover:text-[#0F9D58] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center bg-gray-100 text-gray-600 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#0F9D58] text-white' : ''}`}>
                      ↓
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3" dangerouslySetInnerHTML={{ __html: faq.a }} />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── CALL TO ACTION SECTION ── */}
        <section className="bg-[#0B132B] text-white py-14 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3">
              Ready to Save Up to 90% on Your Electricity Bill?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-6 max-w-xl mx-auto">
              Our certified solar engineers provide complete end-to-end support including free roof shadow analysis, DISCOM net metering, and subsidy paperwork.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => handleOpenConsultation({ source: 'Calculator Page Bottom CTA' })}
                className="bg-[#0F9D58] hover:bg-[#0c8248] text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-[0_0_25px_rgba(15,157,88,0.5)] transition-all transform hover:-translate-y-0.5"
              >
                Book Free Rooftop Site Inspection
              </button>
              <a
                href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
                className="bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold px-5 py-3.5 rounded-xl border border-white/20 transition-all"
              >
                Call: {SITE_CONFIG.contact.primaryPhone}
              </a>
              <a
                href={`tel:${SITE_CONFIG.contact.secondaryPhoneRaw}`}
                className="bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold px-5 py-3.5 rounded-xl border border-white/20 transition-all"
              >
                Call: {SITE_CONFIG.contact.secondaryPhone}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── RELATED SOLUTIONS & GOVT PORTALS ── */}
      <RelatedLinksNetwork currentSlug="calculator" />

      <ServiceFooter />

      {/* ── CONSULTATION MODAL ── */}
      <ConsultationModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        initialData={modalState.initialData}
      />
    </div>
  );
}
