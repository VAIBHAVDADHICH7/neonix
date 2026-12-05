/**
 * Frequently Asked Questions
 * Categorized FAQ database for Homepage, Calculator, and Service Pages
 * Differentiated by search intent: Local Brand + EPC Authority for Home, Tool/Pricing for Calculator
 */

export const FAQS = {
  home: [
    {
      id: 'solar-panel-price-jaipur',
      question: 'What does a rooftop solar system cost with PM Surya Ghar subsidy in 2026?',
      answer:
        'A 3 kW rooftop solar system typically costs ₹1,78,000–₹1,95,000 before subsidy and ₹1,00,000–₹1,17,000 after the ₹78,000 PM Surya Ghar DBT subsidy (Central Cap). A 5 kW system costs roughly ₹2,02,000–₹2,37,000 net after the ₹78,000 subsidy. Use our <a href="/solar-calculator" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Solar Cost &amp; ROI Calculator</a> for exact 1 kW to 10 kW pricing.',
    },
    {
      id: 'best-solar-panel-jaipur',
      question: 'Which solar panels perform best in Rajasthan’s summer heat and dust?',
      answer:
        'For Rajasthan’s 45°C+ summer temperatures and dust storms, Tier-1 <strong>N-Type TOPCon Bifacial</strong> and <strong>Mono PERC Half-Cut DCR solar panels</strong> perform best thanks to their low temperature coefficient and shade tolerance. Residential systems claiming PM Surya Ghar subsidies must use MNRE ALMM &amp; DCR-approved Indian modules.',
    },
    {
      id: 'why-neonix',
      question: 'Why choose Neonix for your rooftop solar installation?',
      answer:
        'Based in Mansarovar, Jaipur, Neonix Infra Solutions LLP is a certified solar EPC company serving all of Rajasthan—including Kota, Ajmer, Sikar, Alwar, Jodhpur, and Udaipur. We deliver end-to-end engineering from 3D shadow analysis and 150 km/h wind-rated structures to complete <a href="https://energy.rajasthan.gov.in/jvvnl" target="_blank" rel="nofollow noopener noreferrer" class="text-[#0284c7] font-bold underline hover:text-[#0369a1]">JVVNL/DISCOM net metering ↗</a> and 25–30 year performance warranties.',
    },
    {
      id: 'services',
      question: 'What solar systems and EPC services does Neonix provide?',
      answer:
        'We engineer and install turnkey solar plants across every segment: <a href="/residential-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Residential Rooftop Solar (1kW–10kW)</a> for homes and villas, <a href="/commercial-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Commercial Solar</a> with 40% accelerated tax depreciation, <a href="/industrial-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Industrial MW-Scale Plants</a> for factories and warehouses, and <a href="/solar-amc" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Solar Cleaning &amp; AMC Services</a>.',
    },
    {
      id: 'jvvnl-net-metering',
      question: 'How does DISCOM net metering work in Rajasthan (JVVNL, AVVNL, JdVVNL)?',
      answer:
        'As an empanelled solar EPC contractor, Neonix handles 100% of the DISCOM workflow across <a href="https://energy.rajasthan.gov.in/jvvnl" target="_blank" rel="nofollow noopener noreferrer" class="text-[#0284c7] font-bold underline hover:text-[#0369a1]">JVVNL ↗</a>, AVVNL, and JdVVNL. Systems up to 10 kW receive fast-track feasibility clearance within 7–15 days. Your bi-directional net meter credits surplus daytime solar units against night consumption and settles annually every March under RERC rules.',
    },
    {
      id: 'rerc-vnm-gnm',
      question: 'What are Virtual Net Metering (VNM) and Group Net Metering (GNM) in Rajasthan?',
      answer:
        'Under updated Rajasthan Electricity Regulatory Commission (RERC) regulations, <strong>Virtual Net Metering (VNM)</strong> allows residents of multi-story apartments to install a shared solar system on common roofs and credit solar savings across individual flat owners’ bills. <strong>Group Net Metering (GNM)</strong> lets consumers adjust surplus rooftop solar units from their home against electricity bills of a shop or office under the same DISCOM.',
    },
    {
      id: 'subsidy-support',
      question: 'How do I claim the ₹78,000 PM Surya Ghar subsidy?',
      answer:
        'Neonix manages complete registration on the PM Surya Ghar National Portal, DCR panel verification, and DISCOM inspection so eligible homeowners receive their Direct Benefit Transfer (₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 Central Cap for 3 kW+) straight into their Aadhaar-linked bank account. Read our <a href="/pm-surya-ghar-yojana" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">PM Surya Ghar Rajasthan Scheme Guide</a>.',
    },
    {
      id: 'warranty',
      question: 'What warranty, roof space, and maintenance do Neonix solar systems include?',
      answer:
        'Each 1 kW setup requires roughly 80–100 sq. ft. of shadow-free rooftop space (or ~65–70 sq. ft. with high-wattage TOPCon modules). All installations include a 25–30 year <a href="https://mnre.gov.in/" target="_blank" rel="nofollow noopener noreferrer" class="text-[#0284c7] font-bold underline hover:text-[#0369a1]">MNRE ALMM ↗</a> panel performance warranty, 5–10 year inverter warranty, and a 5-year water-tight roof leakage guarantee.',
    },
  ],

  calculator: [
    {
      q: 'How is my recommended solar system capacity (kW) calculated?',
      a: 'The calculator estimates your monthly electricity consumption in kWh (units) by dividing your average monthly bill by standard DISCOM tariff slab rates. In high-sunlight regions like Rajasthan, 1 kW of rooftop solar generates approximately 120–135 units per month. We size the exact kW system needed to eliminate up to 90% of your bill. Explore our <a href="/residential-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Residential Solar Solutions (1kW–10kW)</a> or <a href="/commercial-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Commercial Solar Packages</a>.',
    },
    {
      q: 'How does the calculator determine system costs, net savings, and ROI payback?',
      a: 'The tool uses current market turnkey installation rates (Tier-1 TOPCon / Mono PERC modules, on-grid smart inverters, and galvanized structures) minus applicable central DBT subsidies (up to ₹78,000 under PM Surya Ghar). Payback period is computed by dividing net investment by your annual power bill savings. For official government scheme rules, see our <a href="/pm-surya-ghar-yojana" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">PM Surya Ghar Rajasthan Guide</a>.',
    },
    {
      q: 'What is the difference between DCR and Non-DCR solar panels?',
      a: 'DCR (Domestic Content Requirement) panels are manufactured entirely in India using domestically produced solar cells and modules, mandated by <a href="https://mnre.gov.in/" target="_blank" rel="nofollow noopener noreferrer" class="text-[#0284c7] font-bold underline hover:text-[#0369a1]">MNRE ↗</a> to qualify for residential PM Surya Ghar subsidies. Non-DCR panels use high-efficiency imported cells (e.g. N-Type TOPCon) offering lower upfront capital cost for <a href="/commercial-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Commercial</a> and <a href="/industrial-solar" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Industrial</a> plants claiming 40% accelerated depreciation tax savings.',
    },
    {
      q: 'When should I choose Single-Phase (1PH) vs Three-Phase (3PH)?',
      a: 'Single-phase connections are standard for smaller residential homes with sanctioned loads up to 4 kW – 5 kW running standard home appliances. Three-phase connections are required for systems larger than 5 kW, commercial establishments, agricultural connections, or homes operating multiple heavy AC units or machinery.',
    },
    {
      q: 'How does Net Metering work in Rajasthan, and when is the settlement done?',
      a: 'Net metering is governed by <a href="https://energy.rajasthan.gov.in/jvvnl" target="_blank" rel="nofollow noopener noreferrer" class="text-[#0284c7] font-bold underline hover:text-[#0369a1]">JVVNL / RERC regulations ↗</a>. Your bi-directional net meter credits you for solar units exported to the grid during daytime and adjusts against units consumed at night. Under latest RERC rules, surplus units roll over month-to-month and are settled annually every March. Residential systems up to 10 kW enjoy fast-tracked feasibility approvals within 7–15 days.',
    },
    {
      q: 'How much shadow-free roof area is required for installation?',
      a: 'Each 1 kW of rooftop solar requires approximately 64 to 70 sq. ft. of clean, shadow-free rooftop space. For example, a 3 kW system needs about 192 to 210 sq. ft. of unshaded roof area. Check our <a href="/solar-amc" class="text-[#0F9D58] font-bold underline hover:text-[#0b7542]">Solar Care &amp; AMC Maintenance</a> services to keep your panels at maximum output.',
    },
  ],
};
