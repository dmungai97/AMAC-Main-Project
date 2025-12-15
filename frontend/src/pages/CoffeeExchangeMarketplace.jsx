import { useState } from 'react';

const mockCoffeeLots = [
  {
    id: 'cof001',
    batchId: 'BATCH-2025-001',
    origin: 'Muranga, Kenya',
    cherryWeight: '8000 kg',
    farmerName: 'Muranga Cooperative',
    processor: 'Quality Coffee Roasters Ltd',
    status: 'At CMA Warehouse',
    grade: 'AA',
    moisture: '11.2%',
    warehouseLocation: 'CMA-W1, Lot 45',
    whrNumber: 'WHR-2025-001',
    whrStatus: 'Issued',
    quantity: '1200 kg',
    financingAmount: '$24,000',
    bankApproval: 'Approved',
    tradingHouseOffer: '$26,400'
  }
];

export function CoffeeFarmerInterface() {
  const [tab, setTab] = useState('deliver');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard label="Cherry Deliveries" value="12" change="This season" />
        <StatCard label="Total Earnings" value="$18,600" change="From sales" />
        <StatCard label="Pending Payment" value="$8,200" change="After processing" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'deliver'} onClick={() => setTab('deliver')}>🚚 Delivery</TabButton>
          <TabButton active={tab === 'tracking'} onClick={() => setTab('tracking')}>📊 Track Lots</TabButton>
          <TabButton active={tab === 'payment'} onClick={() => setTab('payment')}>💳 Payments</TabButton>
        </div>

        <div className="p-8">
          {tab === 'deliver' && <FarmerDeliveryForm />}
          {tab === 'tracking' && <FarmerLotTracking />}
          {tab === 'payment' && <FarmerPaymentHistory />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeProcessorInterface() {
  const [tab, setTab] = useState('incoming');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Incoming Lots" value="5" change="This week" />
        <StatCard label="Processing" value="8" change="In progress" />
        <StatCard label="Completed" value="24" change="This month" />
        <StatCard label="Avg Grade" value="AA/AB" change="Quality maintained" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'incoming'} onClick={() => setTab('incoming')}>📥 Incoming</TabButton>
          <TabButton active={tab === 'process'} onClick={() => setTab('process')}>⚙️ Processing</TabButton>
          <TabButton active={tab === 'quality'} onClick={() => setTab('quality')}>✅ Quality Certs</TabButton>
        </div>

        <div className="p-8">
          {tab === 'incoming' && <ProcessorIncoming />}
          {tab === 'process' && <ProcessorProcessing />}
          {tab === 'quality' && <ProcessorQualityCerts />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeWarehouseInterface() {
  const [tab, setTab] = useState('intake');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Daily Intake" value="1,200 kg" change="From processors" />
        <StatCard label="Current Stock" value="28,400 kg" change="5 active lots" />
        <StatCard label="Storage Capacity" value="78%" change="35,500 kg available" />
        <StatCard label="Compliance" value="100%" change="All audits passed" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'intake'} onClick={() => setTab('intake')}>📥 Intake</TabButton>
          <TabButton active={tab === 'storage'} onClick={() => setTab('storage')}>📦 Storage</TabButton>
          <TabButton active={tab === 'release'} onClick={() => setTab('release')}>📤 Release</TabButton>
        </div>

        <div className="p-8">
          {tab === 'intake' && <WarehouseIntake />}
          {tab === 'storage' && <WarehouseStorage />}
          {tab === 'release' && <WarehouseRelease />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeCAMInterface() {
  const [tab, setTab] = useState('verify');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Pending Verification" value="3" change="This week" />
        <StatCard label="WHR Issued" value="156" change="Total issued" />
        <StatCard label="Reinsurance Coverage" value="$312,000" change="Active" />
        <StatCard label="Compliance Rate" value="100%" change="All verified" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'verify'} onClick={() => setTab('verify')}>✅ Verify</TabButton>
          <TabButton active={tab === 'whr'} onClick={() => setTab('whr')}>📄 Warehouse Receipts</TabButton>
          <TabButton active={tab === 'reinsure'} onClick={() => setTab('reinsure')}>🛡️ Reinsurance</TabButton>
        </div>

        <div className="p-8">
          {tab === 'verify' && <CAMVerification />}
          {tab === 'whr' && <CAMWarehouseReceipts />}
          {tab === 'reinsure' && <CAMReinsurance />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeBankInterface() {
  const [tab, setTab] = useState('applications');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Loan Applications" value="8" change="Pending review" />
        <StatCard label="Approved Loans" value="$186,000" change="Active" />
        <StatCard label="Collateral Value" value="$312,000" change="WHR backed" />
        <StatCard label="Default Rate" value="0%" change="All performing" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'applications'} onClick={() => setTab('applications')}>📋 Applications</TabButton>
          <TabButton active={tab === 'approved'} onClick={() => setTab('approved')}>✅ Approved Loans</TabButton>
          <TabButton active={tab === 'repayment'} onClick={() => setTab('repayment')}>💳 Repayment</TabButton>
        </div>

        <div className="p-8">
          {tab === 'applications' && <BankApplications />}
          {tab === 'approved' && <BankApprovedLoans />}
          {tab === 'repayment' && <BankRepayment />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeTradingHouseInterface() {
  const [tab, setTab] = useState('listings');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Available Lots" value="12" change="Ready to sell" />
        <StatCard label="Pending Orders" value="5" change="Processing" />
        <StatCard label="Monthly Volume" value="$185,000" change="This month" />
        <StatCard label="Avg Markup" value="12.5%" change="vs market" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'listings'} onClick={() => setTab('listings')}>📋 Listings</TabButton>
          <TabButton active={tab === 'pricing'} onClick={() => setTab('pricing')}>💰 Pricing</TabButton>
          <TabButton active={tab === 'orders'} onClick={() => setTab('orders')}>📦 Orders</TabButton>
        </div>

        <div className="p-8">
          {tab === 'listings' && <TradingHouseListings />}
          {tab === 'pricing' && <TradingHousePricing />}
          {tab === 'orders' && <TradingHouseOrders />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeBuyerInterface() {
  const [tab, setTab] = useState('browse');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Available Lots" value="12" change="High quality" />
        <StatCard label="My Orders" value="3" change="In process" />
        <StatCard label="Total Spent" value="$42,500" change="This year" />
        <StatCard label="Avg Price" value="$22/kg" change="Below market" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'browse'} onClick={() => setTab('browse')}>🔍 Browse</TabButton>
          <TabButton active={tab === 'orders'} onClick={() => setTab('orders')}>📦 My Orders</TabButton>
          <TabButton active={tab === 'escrow'} onClick={() => setTab('escrow')}>🔒 Escrow</TabButton>
        </div>

        <div className="p-8">
          {tab === 'browse' && <BuyerBrowse />}
          {tab === 'orders' && <BuyerOrdersList />}
          {tab === 'escrow' && <BuyerEscrow />}
        </div>
      </div>
    </div>
  );
}

export function CoffeeSettlementInterface() {
  const [tab, setTab] = useState('pending');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Pending Settlements" value="6" change="This week" />
        <StatCard label="Processing" value="$156,000" change="In progress" />
        <StatCard label="Completed" value="$2.4M" change="Total settled" />
        <StatCard label="Avg Processing" value="2.3 days" change="Well maintained" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'pending'} onClick={() => setTab('pending')}>⏳ Pending</TabButton>
          <TabButton active={tab === 'processing'} onClick={() => setTab('processing')}>⚙️ Processing</TabButton>
          <TabButton active={tab === 'completed'} onClick={() => setTab('completed')}>✅ Completed</TabButton>
        </div>

        <div className="p-8">
          {tab === 'pending' && <SettlementPending />}
          {tab === 'processing' && <SettlementProcessing />}
          {tab === 'completed' && <SettlementCompleted />}
        </div>
      </div>
    </div>
  );
}

// Component Sections
function FarmerDeliveryForm() {
  return (
    <div className="max-w-2xl">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-1">Cherry Quantity (kg)</label>
          <input type="number" placeholder="e.g., 8000" className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-1">Harvest Date</label>
          <input type="date" className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-1">Delivery Location</label>
          <select className="w-full px-4 py-2 border border-slate-300 rounded-lg">
            <option>Quality Coffee Roasters Ltd - Nairobi</option>
            <option>Premium Processing - Nakuru</option>
          </select>
        </div>
        <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
          Register Delivery & Get Supply Agreement
        </button>
      </div>
    </div>
  );
}

function FarmerLotTracking() {
  return (
    <div className="space-y-4">
      {mockCoffeeLots.map((lot) => (
        <div key={lot.id} className="border border-slate-200 rounded-lg p-6">
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-xs text-slate-500">BATCH ID</p>
              <p className="font-bold text-slate-900">{lot.batchId}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">CURRENT STATUS</p>
              <p className="font-bold text-green-600">{lot.status}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">EXPECTED PAYMENT</p>
              <p className="text-lg font-bold text-green-600">$8,200</p>
            </div>
          </div>
          <div className="flex items-center text-sm text-slate-600">
            <span>Raw Coffee → Processing → CMA Warehouse → Payment</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function FarmerPaymentHistory() {
  return (
    <div className="space-y-2">
      <div className="p-4 border border-slate-200 rounded-lg">
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium text-slate-900">Batch 2024-045</p>
            <p className="text-sm text-slate-600">Delivered 3 weeks ago</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-slate-900">$4,500</p>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Paid</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessorIncoming() {
  return <div className="text-center py-8 text-slate-600">5 lots awaiting processing schedule setup</div>;
}

function ProcessorProcessing() {
  return <div className="text-center py-8 text-slate-600">8 lots currently in grading, drying, and cleaning stages</div>;
}

function ProcessorQualityCerts() {
  return <div className="text-center py-8 text-slate-600">Quality certificates issued with grading reports and batch IDs</div>;
}

function WarehouseIntake() {
  return (
    <div className="space-y-4">
      {mockCoffeeLots.map((lot) => (
        <div key={lot.id} className="border border-slate-200 rounded-lg p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-slate-500">BATCH</p>
              <p className="font-bold">{lot.batchId}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">QUANTITY</p>
              <p className="font-bold">{lot.quantity}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">GRADE</p>
              <p className="font-bold text-green-600">{lot.grade}</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm h-fit">
              Register Intake
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function WarehouseStorage() {
  return <div className="text-center py-8 text-slate-600">5 active lots in warehouse with real-time monitoring</div>;
}

function WarehouseRelease() {
  return <div className="text-center py-8 text-slate-600">Release lots upon trading house purchase orders</div>;
}

function CAMVerification() {
  return <div className="text-center py-8 text-slate-600">Independent verification of warehouse inventory and quality</div>;
}

function CAMWarehouseReceipts() {
  return (
    <div className="space-y-4">
      <div className="border border-green-200 bg-green-50 rounded-lg p-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-slate-500">WHR NUMBER</p>
            <p className="font-mono font-bold text-slate-900">WHR-2025-001</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">QUANTITY</p>
            <p className="font-bold text-slate-900">1,200 kg</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">GRADE</p>
            <p className="font-bold text-green-600">AA</p>
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-4">Issued for bank financing and trading house execution</p>
      </div>
    </div>
  );
}

function CAMReinsurance() {
  return <div className="text-center py-8 text-slate-600">Optional reinsurance coverage reducing bank exposure</div>;
}

function BankApplications() {
  return <div className="text-center py-8 text-slate-600">8 pending loan applications backed by warehouse receipts</div>;
}

function BankApprovedLoans() {
  return (
    <div className="space-y-4">
      <div className="border border-blue-200 bg-blue-50 rounded-lg p-6">
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <p className="text-xs text-slate-500">LOAN AMOUNT</p>
            <p className="font-bold text-slate-900">$24,000</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">COLLATERAL</p>
            <p className="font-mono text-sm">WHR-2025-001</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">STATUS</p>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-medium">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BankRepayment() {
  return <div className="text-center py-8 text-slate-600">Repayment from buyer settlement proceeds</div>;
}

function TradingHouseListings() {
  return (
    <div className="space-y-4">
      {mockCoffeeLots.map((lot) => (
        <div key={lot.id} className="border border-slate-200 rounded-lg p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-slate-500">PRODUCT</p>
              <p className="font-bold">Coffee - {lot.grade} Grade</p>
              <p className="text-sm text-slate-600">{lot.quantity}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">ORIGIN</p>
              <p className="font-bold text-slate-900">{lot.origin}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">AMAC SELLING PRICE</p>
              <p className="text-lg font-bold text-green-600">{lot.tradingHouseOffer}</p>
            </div>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm h-fit font-medium">
              Create PO
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function TradingHousePricing() {
  return <div className="text-center py-8 text-slate-600">AMAC-set prices based on exchange benchmarks and market conditions</div>;
}

function TradingHouseOrders() {
  return <div className="text-center py-8 text-slate-600">Purchase orders and sales contracts generated for buyers</div>;
}

function BuyerBrowse() {
  return (
    <div className="space-y-4">
      {mockCoffeeLots.map((lot) => (
        <div key={lot.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-all">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-bold text-slate-900">Ethiopian Coffee AA</h4>
              <p className="text-sm text-slate-600">{lot.quantity} available</p>
              <p className="text-xs text-slate-500">{lot.origin}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">PRICE/KG</p>
              <p className="text-xl font-bold text-green-600">$22.00</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">SPECS</p>
              <p className="font-medium text-slate-900">AA Grade, 11.2% moisture</p>
            </div>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm h-fit font-medium">
              Purchase Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function BuyerOrdersList() {
  return <div className="text-center py-8 text-slate-600">Your active purchase orders and delivery tracking</div>;
}

function BuyerEscrow() {
  return <div className="text-center py-8 text-slate-600">Escrow payment management and settlement tracking</div>;
}

function SettlementPending() {
  return <div className="text-center py-8 text-slate-600">Pending settlements awaiting delivery confirmation</div>;
}

function SettlementProcessing() {
  return <div className="text-center py-8 text-slate-600">Settlements in process - splitting funds between AMAC, Bank, and Seller</div>;
}

function SettlementCompleted() {
  return <div className="text-center py-8 text-slate-600">Completed settlements with full audit trail recorded</div>;
}

// Reusable Components
function StatCard({ label, value, change }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-all">
      <p className="text-xs text-slate-600 mb-1">{label}</p>
      <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
      <p className="text-xs text-green-600">{change}</p>
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 px-6 py-4 font-medium text-sm transition-all ${
        active
          ? 'text-green-700 border-b-2 border-green-600'
          : 'text-slate-600 hover:text-slate-900'
      }`}
    >
      {children}
    </button>
  );
}
