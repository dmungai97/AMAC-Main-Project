import { useState } from 'react';
import {
  FreshSupplierInterface,
  FreshBuyerInterface,
  FreshDHLInterface,
  FreshAMACOpsInterface,
} from './FreshProduceMarketplace';
import {
  CoffeeFarmerInterface,
  CoffeeProcessorInterface,
  CoffeeWarehouseInterface,
  CoffeeCAMInterface,
  CoffeeBankInterface,
  CoffeeTradingHouseInterface,
  CoffeeBuyerInterface,
  CoffeeSettlementInterface,
} from './CoffeeExchangeMarketplace';

export default function Dashboard({ user, onNavigate, activeView, onLogout }) {
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  const freshProduceRoles = [
    { id: 'supplier', label: 'Supplier/Exporter', icon: '👨‍🌾', description: 'List and manage avocado exports' },
    { id: 'buyer', label: 'Buyer/Importer', icon: '🛒', description: 'Browse and purchase fresh produce' },
    { id: 'dhl', label: 'DHL Logistics', icon: '📦', description: 'Manage pickups and shipments' },
    { id: 'amac_ops_fresh', label: 'AMAC Operations', icon: '⚙️', description: 'Monitor marketplace activity' }
  ];

  const coffeeRoles = [
    { id: 'farmer', label: 'Farmer/Seller', icon: '👨‍🌾', description: 'Deliver coffee to processor' },
    { id: 'processor', label: 'Processor/Miller', icon: '🏭', description: 'Grade and process coffee' },
    { id: 'warehouse', label: 'AMAC Warehouse', icon: '📦', description: 'Manage warehouse intake' },
    { id: 'cma', label: 'CMA (Collateral Mgr)', icon: '✅', description: 'Verify & issue WHR' },
    { id: 'bank', label: 'Bank/Financier', icon: '🏦', description: 'Approve WHR-backed loans' },
    { id: 'trading_house', label: 'Trading House', icon: '📊', description: 'Execute trades & POs' },
    { id: 'buyer_coffee', label: 'Buyer', icon: '🛒', description: 'Purchase coffee lots' },
    { id: 'sidan', label: 'SIDAN (Settlement)', icon: '💳', description: 'Process payments' }
  ];

  if (selectedModule && selectedRole) {
    return <TradeInterface module={selectedModule} role={selectedRole} user={user} onBack={() => { setSelectedModule(null); setSelectedRole(null); }} onLogout={onLogout} />;
  }

  if (selectedModule) {
    const roles = selectedModule === 'fresh' ? freshProduceRoles : coffeeRoles;
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 p-6">
        <header className="max-w-7xl mx-auto mb-8">
          <button onClick={() => setSelectedModule(null)} className="text-green-700 font-semibold hover:text-green-800 mb-4">
            ← Back to Modules
          </button>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            {selectedModule === 'fresh' ? '🥬 Fresh Produce' : '☕ Coffee Exchange'}
          </h1>
          <p className="text-slate-600 text-lg">Select your role to access the marketplace</p>
        </header>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className="bg-white rounded-xl shadow hover:shadow-xl transition-all border-2 border-transparent hover:border-green-500 p-6 text-center group"
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{role.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{role.label}</h3>
                <p className="text-sm text-slate-600">{role.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-green-700">AMAC Marketplace</h1>
              <p className="text-xs text-slate-600">Agricultural Trade Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900">{user?.name || 'User'}</p>
              <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
            </div>
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-lg bg-red-100 text-red-700 text-sm font-medium hover:bg-red-200 transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            AMAC Trading Modules
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose your commodity trading path. Each module connects suppliers, buyers, financiers, and logistics providers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Fresh Produce Module */}
          <button
            onClick={() => setSelectedModule('fresh')}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-green-500 bg-white text-left"
          >
            <div className="h-48 bg-green-600 overflow-hidden relative group">
              <img
                src="/images/trade.jfif"
                alt="Fresh Produce"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center hidden group-hover:scale-110 transition-transform">
                <div className="text-center">
                  <div className="text-7xl mb-2">🥬</div>
                  <p className="text-white font-bold text-lg">Fresh Produce</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex flex-col items-center justify-center">
                <p className="text-white font-bold text-lg">Fresh Produce</p>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Fresh Produce Trading</h3>
              <p className="text-slate-600 mb-6">
                Fast-moving perishables like avocados with real-time auctions, cold-chain tracking, and rapid settlement.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-green-600"></span>
                  Live auction engine
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-green-600"></span>
                  DHL cold-chain logistics
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-green-600"></span>
                  Escrow-based payment
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-green-600"></span>
                  Real-time tracking
                </div>
              </div>
              <div className="w-full px-6 py-3 rounded-lg bg-green-100 text-green-700 font-semibold group-hover:bg-green-200 transition-all text-center cursor-pointer">
                Enter Fresh Produce →
              </div>
            </div>
          </button>

          {/* Coffee/Long-Life Module */}
          <button
            onClick={() => setSelectedModule('coffee')}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-orange-500 bg-white text-left"
          >
            <div className="h-48 bg-orange-600 overflow-hidden relative group">
              <img
                src="/images/coffee_1.jpg"
                alt="Coffee Exchange"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center hidden group-hover:scale-110 transition-transform">
                <div className="text-center">
                  <div className="text-7xl mb-2">☕</div>
                  <p className="text-white font-bold text-lg">Coffee Exchange</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex flex-col items-center justify-center">
                <p className="text-white font-bold text-lg">Coffee Exchange</p>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Long-Life Commodities</h3>
              <p className="text-slate-600 mb-6">
                Exotic products like coffee with warehouse receipts, CMA verification, and bank-backed financing for premium quality assurance.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                  CMA warehouse management
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                  Warehouse Receipt financing
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                  Bank-backed loans
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                  SIDAN settlement
                </div>
              </div>
              <div className="w-full px-6 py-3 rounded-lg bg-orange-100 text-orange-700 font-semibold group-hover:bg-orange-200 transition-all text-center cursor-pointer">
                Enter Coffee Exchange →
              </div>
            </div>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-green-600">
            <div className="text-3xl font-bold text-green-600 mb-1">150+</div>
            <p className="text-sm text-slate-600">Active Suppliers</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-green-600">
            <div className="text-3xl font-bold text-green-600 mb-1">280+</div>
            <p className="text-sm text-slate-600">Verified Buyers</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-green-600">
            <div className="text-3xl font-bold text-green-600 mb-1">$12M+</div>
            <p className="text-sm text-slate-600">Trade Volume</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-green-600">
            <div className="text-3xl font-bold text-green-600 mb-1">98%</div>
            <p className="text-sm text-slate-600">On-Time Delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TradeInterface({ module, role, user, onBack, onLogout }) {
  const [currentStep, setCurrentStep] = useState('home');

  const renderContent = () => {
    if (module === 'fresh') {
      return <FreshProduceInterface role={role} currentStep={currentStep} setCurrentStep={setCurrentStep} />;
    } else {
      return <CoffeeExchangeInterface role={role} currentStep={currentStep} setCurrentStep={setCurrentStep} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="text-green-700 font-semibold hover:text-green-800 flex items-center gap-2"
            >
              ← Back
            </button>
            <div className="border-l border-slate-200 pl-4">
              <h1 className="text-lg font-bold text-slate-900">
                {module === 'fresh' ? '🥬 Fresh Produce' : '☕ Coffee Exchange'}
              </h1>
              <p className="text-xs text-slate-600 capitalize">{role.replace('_', ' ')}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="px-4 py-2 rounded-lg bg-red-100 text-red-700 text-sm font-medium hover:bg-red-200"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </div>
    </div>
  );
}

function FreshProduceInterface({ role, currentStep, setCurrentStep }) {
  if (role === 'supplier') return <FreshSupplierInterface />;
  if (role === 'buyer') return <FreshBuyerInterface />;
  if (role === 'dhl') return <FreshDHLInterface />;
  if (role === 'amac_ops_fresh') return <FreshAMACOpsInterface />;
}

function CoffeeExchangeInterface({ role, currentStep, setCurrentStep }) {
  if (role === 'farmer') return <CoffeeFarmerInterface />;
  if (role === 'processor') return <CoffeeProcessorInterface />;
  if (role === 'warehouse') return <CoffeeWarehouseInterface />;
  if (role === 'cma') return <CoffeeCAMInterface />;
  if (role === 'bank') return <CoffeeBankInterface />;
  if (role === 'trading_house') return <CoffeeTradingHouseInterface />;
  if (role === 'buyer_coffee') return <CoffeeBuyerInterface />;
  if (role === 'sidan') return <CoffeeSettlementInterface />;
}

// Fresh Produce Module Components
function FreshSupplierDashboard({ currentStep, setCurrentStep }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900">Supplier Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <ActionCard icon="📤" title="List Product" description="Create new avocado listings" onClick={() => setCurrentStep('list')} />
        <ActionCard icon="🔄" title="Active Listings" description="View and manage your listings" onClick={() => setCurrentStep('listings')} />
        <ActionCard icon="📊" title="Orders & Analytics" description="Track sales and performance" onClick={() => setCurrentStep('orders')} />
      </div>
      {currentStep === 'list' && <FreshProductListing />}
      {currentStep === 'listings' && <FreshListingsView />}
      {currentStep === 'orders' && <FreshSupplierOrders />}
    </div>
  );
}

function FreshBuyerDashboard({ currentStep, setCurrentStep }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900">Buyer Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <ActionCard icon="🔍" title="Browse Auctions" description="Find fresh avocados" onClick={() => setCurrentStep('auctions')} />
        <ActionCard icon="📦" title="My Orders" description="Track your purchases" onClick={() => setCurrentStep('myorders')} />
        <ActionCard icon="📍" title="Track Shipment" description="Real-time delivery updates" onClick={() => setCurrentStep('tracking')} />
      </div>
      {currentStep === 'auctions' && <FreshAuctionBrowser />}
      {currentStep === 'myorders' && <BuyerOrders />}
      {currentStep === 'tracking' && <ShipmentTracking />}
    </div>
  );
}

function FreshDHLDashboard({ currentStep, setCurrentStep }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900">DHL Logistics Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <ActionCard icon="📋" title="Pickup Requests" description="Pending pickups" onClick={() => setCurrentStep('pickups')} />
        <ActionCard icon="✈️" title="In Transit" description="Active shipments" onClick={() => setCurrentStep('transit')} />
        <ActionCard icon="✅" title="Delivered" description="Completed deliveries" onClick={() => setCurrentStep('delivered')} />
      </div>
    </div>
  );
}

function FreshAmacOpsDashboard({ currentStep, setCurrentStep }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900">AMAC Operations</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <ActionCard icon="📊" title="Live Auctions" description="Monitor all auctions" onClick={() => setCurrentStep('monitor')} />
        <ActionCard icon="💳" title="Settlements" description="Payment processing" onClick={() => setCurrentStep('settlements')} />
        <ActionCard icon="📈" title="Analytics" description="Market insights" onClick={() => setCurrentStep('analytics')} />
      </div>
    </div>
  );
}

// Coffee Module Components (Placeholder - will implement next)
function CoffeeFarmerDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">Farmer interface coming soon</p></div>;
}

function CoffeeProcessorDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">Processor interface coming soon</p></div>;
}

function CoffeeWarehouseDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">Warehouse interface coming soon</p></div>;
}

function CoffeeCAMDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">CMA interface coming soon</p></div>;
}

function CoffeeBankDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">Bank interface coming soon</p></div>;
}

function CoffeeTradingHouseDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">Trading House interface coming soon</p></div>;
}

function CoffeeBuyerDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">Coffee Buyer interface coming soon</p></div>;
}

function CoffeeSettlementDashboard({ currentStep, setCurrentStep }) {
  return <div className="bg-white rounded-xl shadow p-8 text-center"><p className="text-slate-600">SIDAN Settlement interface coming soon</p></div>;
}

// Reusable Components
function ActionCard({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl shadow hover:shadow-lg transition-all border-2 border-transparent hover:border-green-500 p-6 text-left group"
    >
      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </button>
  );
}

// Fresh Produce Sub-Components (Placeholder implementations)
function FreshProductListing() {
  return <div className="bg-white rounded-xl shadow p-8"><p className="text-slate-600">Product listing form coming soon</p></div>;
}

function FreshListingsView() {
  return <div className="bg-white rounded-xl shadow p-8"><p className="text-slate-600">Active listings view coming soon</p></div>;
}

function FreshSupplierOrders() {
  return <div className="bg-white rounded-xl shadow p-8"><p className="text-slate-600">Orders dashboard coming soon</p></div>;
}

function FreshAuctionBrowser() {
  return <div className="bg-white rounded-xl shadow p-8"><p className="text-slate-600">Auction browser coming soon</p></div>;
}

function BuyerOrders() {
  return <div className="bg-white rounded-xl shadow p-8"><p className="text-slate-600">Buyer orders coming soon</p></div>;
}

function ShipmentTracking() {
  return <div className="bg-white rounded-xl shadow p-8"><p className="text-slate-600">Shipment tracking coming soon</p></div>;
}
