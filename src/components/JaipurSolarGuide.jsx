import SpotlightCard from './UI/SpotlightCard';
import {
  JAIPUR_CLIMATE_FACTS,
  JAIPUR_SOLAR_PRICE_TABLE,
  JAIPUR_PANEL_TYPES,
  JAIPUR_INSTALLATION_STEPS,
  JAIPUR_SERVICE_AREAS,
} from '../data';

export default function JaipurSolarGuide({ onOpenConsultation }) {
  return (
    <section
      id="solar-panel-jaipur-guide"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative bg-[#F8FAFC] border-t border-slate-200/80"
      aria-label="Rajasthan Rooftop Solar Pricing, Subsidy and Installation Guide"
    >
      {/* ── 1. EDITORIAL INTRO & RAJASTHAN SOLAR ADVANTAGE ── */}
      <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 reveal-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b7542]/10 border border-[#0b7542]/25 mb-3.5">
          <span className="w-2 h-2 rounded-full bg-[#0F9D58]" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#0b7542]">
            Rajasthan Rooftop Solar Guide (2026)
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight leading-tight">
          Pricing, Subsidy &amp; <span className="text-[#0b7542]">Installation Process</span>
        </h2>
          <p className="text-[#374151] text-sm sm:text-base md:text-lg mt-4 leading-relaxed font-normal">
          With over 300 clear sunny days each year, rooftop solar is one of the smartest long-term investments for homeowners, shops, schools, and factories across Rajasthan. From our office in Mansarovar, Jaipur, Neonix Infra Solutions supplies and installs Tier-1 MNRE-approved solar systems with end-to-end DISCOM net metering, wind-resistant mounting structures, and direct{' '}
          <a href="/pm-surya-ghar-yojana" className="text-[#0b7542] font-bold underline hover:text-[#0F9D58]">
            PM Surya Ghar subsidies up to ₹78,000
          </a>
          .
        </p>
      </div>

      {/* Jaipur Solar Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-16">
        {JAIPUR_CLIMATE_FACTS.map((fact) => (
          <SpotlightCard
            key={fact.label}
            className="reveal-up bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all"
            spotlightColor="rgba(15, 157, 88, 0.08)"
          >
            <p className="text-xl sm:text-2xl font-black text-[#0b7542]">{fact.value}</p>
            <h3 className="text-sm sm:text-base font-bold text-[#111827] mt-1">{fact.label}</h3>
            <p className="text-xs sm:text-sm text-[#374151] mt-2 leading-relaxed">{fact.detail}</p>
          </SpotlightCard>
        ))}
      </div>

      {/* ── 2. SOLAR PANEL PRICE IN JAIPUR (2026 TABLE) ── */}
      <div className="mb-14 sm:mb-20 reveal-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
              Turnkey Solar Pricing (1 kW to 10 kW With Subsidy)
            </h3>
            <p className="text-xs sm:text-base text-[#374151] mt-1.5 max-w-3xl">
              Compare estimated turnkey system costs, monthly unit generation across Rajasthan DISCOMs, and net investment after central DBT subsidy.
            </p>
          </div>
          <a
            href="/solar-calculator"
            className="inline-flex items-center justify-center gap-1.5 bg-[#0B132B] hover:bg-[#0b7542] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Calculate Exact System Cost</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#0B132B] text-white text-xs sm:text-sm">
                  <th className="py-3.5 px-4 font-bold">System Capacity</th>
                  <th className="py-3.5 px-4 font-bold">Shadow-Free Roof</th>
                  <th className="py-3.5 px-4 font-bold">Units / Month</th>
                  <th className="py-3.5 px-4 font-bold">Est. Gross Cost</th>
                  <th className="py-3.5 px-4 font-bold">Govt. Subsidy</th>
                  <th className="py-3.5 px-4 font-bold">Est. Net Price</th>
                  <th className="py-3.5 px-4 font-bold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-xs sm:text-sm text-[#374151]">
                {JAIPUR_SOLAR_PRICE_TABLE.map((row) => (
                  <tr
                    key={row.capacity}
                    className={`transition-colors ${
                      row.popular ? 'bg-emerald-50/70 hover:bg-emerald-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-[#111827] whitespace-nowrap">
                      <span>{row.capacity}</span>
                      {row.popular && (
                        <span className="ml-2 inline-block text-[10px] font-extrabold uppercase bg-[#0F9D58] text-white px-2 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.roofArea}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#111827] whitespace-nowrap">{row.monthlyUnits}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.grossCost}</td>
                    <td className="py-3.5 px-4 font-bold text-[#D97706] whitespace-nowrap">{row.subsidy}</td>
                    <td className="py-3.5 px-4 font-black text-[#0b7542] whitespace-nowrap">{row.netCost}</td>
                    <td className="py-3.5 px-4 text-xs">{row.idealFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4B5563]">
            <span>
              * Prices include Tier-1 ALMM DCR panels, smart inverter, hot-dip galvanized structure, ACDB/DCDB protection,
              earthing, and DISCOM net metering liaison.
            </span>
            <a href="/residential-solar" className="font-bold text-[#0b7542] hover:underline shrink-0">
              See Residential Packages →
            </a>
          </div>
        </div>
      </div>

      {/* ── 3. TYPES OF SOLAR PANELS FOR JAIPUR CLIMATE ── */}
      <div className="mb-14 sm:mb-20 reveal-up">
        <div className="max-w-3xl mb-8">
          <h3 className="text-xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
            Choosing the Right Solar Panel Technology for Rajasthan’s Climate
          </h3>
          <p className="text-xs sm:text-base text-[#374151] mt-2 leading-relaxed">
            Because rooftop temperatures across Rajasthan frequently cross 45°C during peak summer, selecting high-efficiency solar
            panels with low thermal degradation and strong wind-load structures ensures higher daily savings over 25 to 30 years.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {JAIPUR_PANEL_TYPES.map((panel) => (
            <SpotlightCard
              key={panel.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              spotlightColor="rgba(15, 157, 88, 0.08)"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${panel.badgeClass}`}>
                    {panel.badge}
                  </span>
                  <span className="text-xs font-bold text-[#4B5563]">{panel.efficiency}</span>
                </div>
                <h4 className="text-lg font-extrabold text-[#111827] mb-2">{panel.title}</h4>
                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed mb-4">{panel.description}</p>
                <ul className="space-y-2 border-t border-slate-100 pt-3.5">
                  {panel.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-[#374151]">
                      <span className="text-[#0F9D58] font-bold mt-0.5" aria-hidden="true">
                        ✓
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* ── 4. 5-STEP INSTALLATION PROCESS IN JAIPUR ── */}
      <div className="mb-14 sm:mb-20 bg-[#0F172A] text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-white/10 shadow-xl reveal-up">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00BFA6]">
            Turnkey Solar EPC Execution
          </span>
          <h3 className="text-xl sm:text-3xl font-extrabold text-white mt-2">
            How Turnkey Installation &amp; DISCOM Net Metering Works
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
            Our Jaipur-based engineering team handles everything from free rooftop inspection to JVVNL, AVVNL &amp; JdVVNL paperwork,
            bi-directional metering, and post-installation{' '}
            <a href="/solar-amc" className="text-[#00BFA6] font-bold underline hover:text-white">
              RO water panel cleaning &amp; AMC care
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {JAIPUR_INSTALLATION_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-black text-[#00BFA6] font-mono">STEP {item.step}</span>
                <h4 className="text-sm sm:text-base font-bold text-white mt-1.5 mb-2 leading-snug">{item.title}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 5. HYPER-LOCAL JAIPUR AREAS & INDUSTRIAL ZONES SERVED ── */}
      <div className="reveal-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-3xl">
            <h3 className="text-xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
              Serving All of Rajasthan From Our Jaipur Office
            </h3>
            <p className="text-xs sm:text-base text-[#374151] mt-2 leading-relaxed">
              Our survey and engineering teams operate daily across Jaipur colonies and RIICO industrial zones, while executing residential,{' '}
              <a href="/commercial-solar" className="text-[#0b7542] font-bold underline">
                commercial
              </a>{' '}
              and{' '}
              <a href="/industrial-solar" className="text-[#0b7542] font-bold underline">
                industrial solar plants
              </a>{' '}
              across Kota, Ajmer, Sikar, Alwar, Jodhpur, Udaipur, and Bhiwadi.
            </p>
          </div>
          {onOpenConsultation && (
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="bg-[#0F9D58] hover:bg-[#0c8248] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer shrink-0 self-start md:self-auto"
            >
              Book Free Site Survey →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {JAIPUR_SERVICE_AREAS.map((area) => (
            <div key={area.zone} className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h4 className="text-base font-extrabold text-[#111827]">{area.zone}</h4>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#0b7542]/10 text-[#0b7542] px-2.5 py-0.5 rounded-full">
                  {area.badge}
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {area.localities.map((loc) => (
                  <li
                    key={loc}
                    className="text-xs text-[#374151] bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-lg font-medium"
                  >
                    {loc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
