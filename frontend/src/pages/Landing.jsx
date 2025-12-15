export default function Landing({ onLoginClick }) {
  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm sm:text-base font-bold text-green-700">
                AMAC
              </span>
              <span className="text-[10px] sm:text-xs text-green-600 uppercase tracking-wider font-medium">
                Africa Mega Agri
              </span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#home" className="text-slate-700 hover:text-green-700 transition-colors font-medium">
              Home
            </a>
            <a href="#modules" className="text-slate-700 hover:text-green-700 transition-colors font-medium">
              Modules
            </a>
            <a href="#features" className="text-slate-700 hover:text-green-700 transition-colors font-medium">
              Features
            </a>
            <a href="#partners" className="text-slate-700 hover:text-green-700 transition-colors font-medium">
              Partners
            </a>
            <button
              type="button"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-all"
              onClick={onLoginClick}
            >
              Sign In
            </button>
          </nav>
          <button
            type="button"
            className="md:hidden px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold"
            onClick={onLoginClick}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-green-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-green-600"></span>
                Agricultural Trade Platform
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-4">
                From farm gate to global buyer
              </h1>
              <p className="text-lg text-slate-600 mb-6 max-w-lg leading-relaxed">
                AMAC connects farmers, exporters, financiers, and logistics providers in one unified marketplace. Trade fresh produce and long-life commodities with transparency, speed, and trust.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <button
                  onClick={onLoginClick}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold shadow-lg hover:shadow-xl hover:from-green-700 hover:to-green-800 transition-all"
                >
                  Start Trading Now
                </button>
                <a
                  href="#features"
                  className="px-6 py-3 rounded-lg border-2 border-green-200 text-green-700 font-semibold hover:bg-green-50 transition-all"
                >
                  Learn More
                </a>
              </div>
              <p className="text-sm text-slate-500">
                ✓ Real-time auctions · Warehouse visibility · Trade finance · End-to-end tracking
              </p>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/trade.jfif"
                  alt="Agricultural marketplace"
                  className="w-full h-80 md:h-96 object-cover"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect fill='%2316a34a' width='800' height='600'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white' font-weight='bold'%3EAMAC Marketplace%3C/text%3E%3C/svg%3E";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-orange-500/10 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-green-500/10 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES SECTION */}
      <section id="modules" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              AMAC Trading Modules
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Specialized workflows for different commodity types and trading patterns
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Fresh Produce Module */}
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-green-100 bg-gradient-to-br from-green-50 to-white">
              <div className="h-48 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
                    <circle cx="20" cy="20" r="15" fill="white" opacity="0.3" />
                    <circle cx="80" cy="30" r="20" fill="white" opacity="0.2" />
                    <circle cx="70" cy="80" r="18" fill="white" opacity="0.25" />
                  </svg>
                </div>
                <div className="relative text-center">
                  <div className="text-6xl mb-2">🥬</div>
                  <p className="text-white font-bold text-lg">Fresh Produce</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Fresh Produce Module</h3>
                <p className="text-slate-600 mb-4">
                  For perishable goods requiring rapid fulfillment, including avocados and fresh vegetables.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-4">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-600"></span>
                    Live auction engine
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-600"></span>
                    Cold-chain tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-600"></span>
                    DHL integrated logistics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-600"></span>
                    Real-time shipment visibility
                  </li>
                </ul>
                <button onClick={onLoginClick} className="w-full px-4 py-2 rounded-lg bg-green-100 text-green-700 font-semibold hover:bg-green-200 transition-all">
                  Explore Auctions
                </button>
              </div>
            </div>

            {/* Long-Life Commodities Module */}
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-orange-100 bg-gradient-to-br from-orange-50 to-white">
              <div className="h-48 bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
                    <rect x="10" y="10" width="30" height="80" fill="white" opacity="0.3" rx="2" />
                    <rect x="50" y="20" width="35" height="70" fill="white" opacity="0.25" rx="2" />
                  </svg>
                </div>
                <div className="relative text-center">
                  <div className="text-6xl mb-2">☕</div>
                  <p className="text-white font-bold text-lg">Long-Life Commodities</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Long-Life Commodities Module</h3>
                <p className="text-slate-600 mb-4">
                  For shelf-stable products requiring processing and grading, including coffee, tea, and grains.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-4">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                    CMA warehouse management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                    Warehouse receipt financing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                    Quality grading & verification
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                    Trade finance integration
                  </li>
                </ul>
                <button onClick={onLoginClick} className="w-full px-4 py-2 rounded-lg bg-orange-100 text-orange-700 font-semibold hover:bg-orange-200 transition-all">
                  Trade Commodities
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COMMODITIES */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Featured Kenyan Commodities</h3>
          <p className="text-slate-600 mb-8 max-w-2xl">
            AMAC supports exports of Kenya's finest agricultural products to global markets
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <CommodityCard image="/images/trade.jfif" title="Avocados" category="Fresh Produce" description="Premium quality export grade" />
            <CommodityCard image="/images/coffee_1.jpg" title="Coffee" category="Long-Life" description="Specialty lots with traceability" />
            <CommodityCard image="/images/tea.jpg" title="Tea" category="Long-Life" description="Export quality assurance" />
            <CommodityCard image="/images/maize.jpg" title="Maize" category="Long-Life" description="Bulk commodity contracts" />
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Core Platform Features
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need for transparent, efficient agricultural trade
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🔄"
              title="Structured Trading"
              description="Real-time auctions and direct negotiations with transparent price discovery"
            />
            <FeatureCard
              icon="📦"
              title="Logistics Orchestration"
              description="DHL-integrated export workflows with cold-chain tracking and documentation"
            />
            <FeatureCard
              icon="💰"
              title="Trade Finance"
              description="Warehouse receipt financing, letters of credit, and bank guarantees"
            />
            <FeatureCard
              icon="✅"
              title="Quality Verification"
              description="CMA-managed warehouses with grading, sorting, and compliance checks"
            />
            <FeatureCard
              icon="🏦"
              title="Payment Settlement"
              description="Escrow payments, multi-currency settlement, and commission management"
            />
            <FeatureCard
              icon="📊"
              title="Real-Time Tracking"
              description="End-to-end visibility from farm to buyer with digital audit trail"
            />
          </div>
        </div>
      </section>

      {/* ECOSYSTEM PARTICIPANTS */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              AMAC Ecosystem Participants
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A unified network of suppliers, buyers, financiers, and service providers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ParticipantCard
              color="orange"
              icon="👨‍🌾"
              title="Suppliers"
              description="Farmers, cooperatives, processors, and exporters"
            />
            <ParticipantCard
              color="green"
              icon="🛒"
              title="Buyers"
              description="Wholesalers, retailers, and food companies"
            />
            <ParticipantCard
              color="blue"
              icon="🏦"
              title="Financiers"
              description="Banks and financial institutions"
            />
            <ParticipantCard
              color="purple"
              icon="📦"
              title="Logistics Partners"
              description="DHL for export and cold-chain management"
            />
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <ParticipantCard
              color="teal"
              icon="🏢"
              title="CMA (Collateral Management)"
              description="Warehouse operations and receipt issuance"
              fullWidth
            />
            <ParticipantCard
              color="indigo"
              icon="⚙️"
              title="AMAC Operations"
              description="Marketplace orchestration and oversight"
              fullWidth
            />
          </div>
        </div>
      </section>

      {/* STAKEHOLDERS BY MODULE */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Platform Stakeholders
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Key participants in each trading module
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Fresh Produce Stakeholders */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="text-3xl">🥬</span> Fresh Produce Module
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">Avocado Exporter (Kenya)</p>
                    <p className="text-sm text-slate-600">Supplier and product lister</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">Avocado Buyer (UAE)</p>
                    <p className="text-sm text-slate-600">Buyer and auction participant</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">UBA Bank</p>
                    <p className="text-sm text-slate-600">Trade financing provider</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">DHL Logistics</p>
                    <p className="text-sm text-slate-600">Cold-chain export coordinator</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">Bank of Buyer (UAE)</p>
                    <p className="text-sm text-slate-600">Settlement and payment processor</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">AMAC Jafza & Bank</p>
                    <p className="text-sm text-slate-600">Escrow and settlement management</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Long-Life Commodities Stakeholders */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-orange-500">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="text-3xl">☕</span> Long-Life Commodities Module
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">FMO (Farm Management Org)</p>
                    <p className="text-sm text-slate-600">Farmer aggregation & collection</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">Coffee Factory (Kirinyaga)</p>
                    <p className="text-sm text-slate-600">Processing and grading</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">KPCU (Milling)</p>
                    <p className="text-sm text-slate-600">Secondary processing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">ACE Global (CMA)</p>
                    <p className="text-sm text-slate-600">Collateral management & warehouse</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">Kenya RE (Reinsurance)</p>
                    <p className="text-sm text-slate-600">Risk coverage for goods</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">UBA Bank</p>
                    <p className="text-sm text-slate-600">Trade finance on warehouse receipts</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">Trading House</p>
                    <p className="text-sm text-slate-600">Purchase orders and trading</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">UAE Settlement Bank & AMAC Jafza</p>
                    <p className="text-sm text-slate-600">Final settlement and clearing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold text-lg mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-slate-900">DHL Logistics</p>
                    <p className="text-sm text-slate-600">Export and international transport</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW SHOWCASE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Complete Trade Workflow
            </h2>
            <p className="text-lg text-slate-600">
              From product listing to settlement, streamlined in one platform
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <WorkflowStep num="1" title="Supplier Onboarding" description="Verified suppliers list products under Fresh or Long-Life categories" />
            <WorkflowStep num="2" title="Buyer Discovery" description="Buyers browse catalog, join auctions, or initiate negotiations" />
            <WorkflowStep num="3" title="Trade Agreement" description="Parties agree on pricing, volumes, timelines. Contract auto-generated" />
            <WorkflowStep num="4" title="Financing & Logistics" description="CMA verification, warehouse receipts, DHL export coordination" />
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <WorkflowStep num="5" title="Payment & Settlement" description="Escrow payments via partner bank with commission deduction" />
            <WorkflowStep num="6" title="Delivery & Tracking" description="Real-time shipment tracking with proof of delivery" />
            <WorkflowStep num="7" title="Completion & Reporting" description="Settlement finalized, full audit trail recorded" />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Agricultural Trade?
          </h2>
          <p className="text-lg text-green-50 mb-8 max-w-2xl mx-auto">
            Join AMAC today and connect with a network of verified suppliers, buyers, and financiers across Africa
          </p>
          <button
            onClick={onLoginClick}
            className="px-8 py-4 rounded-lg bg-white text-green-700 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            Get Started Now →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="hover:text-white transition">Home</a></li>
                <li><a href="#modules" className="hover:text-white transition">Modules</a></li>
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Commodities</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Fresh Produce</a></li>
                <li><a href="#" className="hover:text-white transition">Coffee & Tea</a></li>
                <li><a href="#" className="hover:text-white transition">Grains</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2025 AMAC - Africa Mega Agri Corp PLC. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <span className="text-sm">Built for African agricultural trade</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CommodityCard({ image, title, category, description }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition-all border border-slate-100 overflow-hidden">
      <div className="h-40 overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextElementSibling.style.display = 'block';
          }}
        />
        <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-5xl hidden">📦</div>
      </div>
      <div className="p-4">
        <h4 className="text-lg font-bold text-slate-900 mb-1">{title}</h4>
        <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2">{category}</p>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-100 p-6 hover:shadow-lg transition-all">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function ParticipantCard({ color, icon, title, description, fullWidth }) {
  const colorClasses = {
    orange: "bg-orange-50 border-orange-200 text-orange-700",
    green: "bg-green-50 border-green-200 text-green-700",
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    teal: "bg-teal-50 border-teal-200 text-teal-700",
    indigo: "bg-indigo-50 border-indigo-200 text-indigo-700"
  };

  return (
    <div className={`rounded-xl border p-6 hover:shadow-lg transition-all ${colorClasses[color]} ${fullWidth ? 'md:col-span-1' : ''}`}>
      <div className="text-4xl mb-3">{icon}</div>
      <h4 className="text-lg font-bold mb-2">{title}</h4>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
}

function WorkflowStep({ num, title, description }) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-orange-50 rounded-xl border border-green-100 p-6 relative">
      <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gradient-to-r from-green-600 to-orange-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">
        {num}
      </div>
      <h4 className="text-lg font-bold text-slate-900 mb-2 mt-2">{title}</h4>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  );
}
