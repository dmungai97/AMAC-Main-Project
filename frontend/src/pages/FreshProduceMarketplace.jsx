import { useState } from 'react';

// Mock data for fresh produce listings and auctions
const mockListings = [
  {
    id: 'fp001',
    product: 'Avocados',
    grade: 'Export Grade',
    quantity: '5000 kg',
    location: 'Nakuru, Kenya',
    pickupWindow: '2025-01-15 to 2025-01-18',
    certifications: ['KEBS', 'KEPHIS'],
    supplier: 'Kenya Avocado Growers',
    pricePerKg: '$2.50',
    listingDate: '2025-01-10',
    status: 'Active Auction',
    currentBid: '$12,500',
    bids: 8
  },
  {
    id: 'fp002',
    product: 'Avocados',
    grade: 'Premium',
    quantity: '3000 kg',
    location: 'Kisumu, Kenya',
    pickupWindow: '2025-01-16 to 2025-01-19',
    certifications: ['KEBS'],
    supplier: 'Rift Valley Exports',
    pricePerKg: '$3.20',
    listingDate: '2025-01-09',
    status: 'Direct Negotiation',
    buyerCount: 3
  }
];

const mockOrders = [
  {
    id: 'ord001',
    product: 'Avocados',
    quantity: '2000 kg',
    buyer: 'UAE Import Co',
    price: '$5,000',
    status: 'DHL Pickup Scheduled',
    tracking: 'DHL123456789',
    estimatedDelivery: '2025-01-20',
    paymentStatus: 'Escrow Confirmed'
  },
  {
    id: 'ord002',
    product: 'Avocados',
    quantity: '1500 kg',
    buyer: 'Middle East Traders',
    price: '$3,750',
    status: 'In Transit',
    tracking: 'DHL987654321',
    estimatedDelivery: '2025-01-19',
    paymentStatus: 'Escrow Locked'
  }
];

export function FreshSupplierInterface() {
  const [tab, setTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Active Listings" value="8" change="+2 this week" />
        <StatCard label="Total Sales" value="$45,300" change="+$8,500 this month" />
        <StatCard label="Pending Payment" value="$12,400" change="2 orders" />
        <StatCard label="Avg Rating" value="4.8/5" change="142 reviews" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'dashboard'} onClick={() => setTab('dashboard')}>📊 Dashboard</TabButton>
          <TabButton active={tab === 'listings'} onClick={() => setTab('listings')}>📋 My Listings</TabButton>
          <TabButton active={tab === 'orders'} onClick={() => setTab('orders')}>📦 Orders</TabButton>
          <TabButton active={tab === 'analytics'} onClick={() => setTab('analytics')}>📈 Analytics</TabButton>
        </div>

        <div className="p-8">
          {tab === 'dashboard' && <SupplierDashboard />}
          {tab === 'listings' && <SupplierListings />}
          {tab === 'orders' && <SupplierOrders />}
          {tab === 'analytics' && <SupplierAnalytics />}
        </div>
      </div>
    </div>
  );
}

export function FreshBuyerInterface() {
  const [tab, setTab] = useState('browse');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Active Bids" value="5" change="2 winning" />
        <StatCard label="Total Spent" value="$23,500" change="This quarter" />
        <StatCard label="Orders In Transit" value="3" change="All on schedule" />
        <StatCard label="Avg Delivery Time" value="8.2 days" change="vs 10 day avg" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'browse'} onClick={() => setTab('browse')}>🔍 Browse Auctions</TabButton>
          <TabButton active={tab === 'orders'} onClick={() => setTab('orders')}>📦 My Orders</TabButton>
          <TabButton active={tab === 'tracking'} onClick={() => setTab('tracking')}>🚚 Track Shipments</TabButton>
        </div>

        <div className="p-8">
          {tab === 'browse' && <BuyerAuctionBrowser />}
          {tab === 'orders' && <BuyerOrders />}
          {tab === 'tracking' && <BuyerShipmentTracking />}
        </div>
      </div>
    </div>
  );
}

export function FreshDHLInterface() {
  const [tab, setTab] = useState('pending');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Pending Pickups" value="12" change="4 urgent" />
        <StatCard label="In Transit" value="28" change="All on schedule" />
        <StatCard label="Delivered Today" value="5" change="100% on time" />
        <StatCard label="Avg Delivery Time" value="7.8 days" change="Cold chain maintained" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'pending'} onClick={() => setTab('pending')}>📋 Pickup Requests</TabButton>
          <TabButton active={tab === 'transit'} onClick={() => setTab('transit')}>✈️ In Transit</TabButton>
          <TabButton active={tab === 'delivered'} onClick={() => setTab('delivered')}>✅ Delivered</TabButton>
        </div>

        <div className="p-8">
          {tab === 'pending' && <DHLPickupRequests />}
          {tab === 'transit' && <DHLInTransit />}
          {tab === 'delivered' && <DHLDelivered />}
        </div>
      </div>
    </div>
  );
}

export function FreshAMACOpsInterface() {
  const [tab, setTab] = useState('monitor');

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Active Auctions" value="24" change="8 closing soon" />
        <StatCard label="Daily Volume" value="$156,200" change="+12% vs yesterday" />
        <StatCard label="Disputes" value="2" change="Both in resolution" />
        <StatCard label="Platform Health" value="99.8%" change="All systems normal" />
      </div>

      <div className="bg-white rounded-xl shadow">
        <div className="border-b border-slate-200 flex">
          <TabButton active={tab === 'monitor'} onClick={() => setTab('monitor')}>📊 Auctions Monitor</TabButton>
          <TabButton active={tab === 'settlements'} onClick={() => setTab('settlements')}>💳 Settlements</TabButton>
          <TabButton active={tab === 'compliance'} onClick={() => setTab('compliance')}>📋 Compliance</TabButton>
        </div>

        <div className="p-8">
          {tab === 'monitor' && <AuctionMonitor />}
          {tab === 'settlements' && <SettlementsMonitor />}
          {tab === 'compliance' && <ComplianceMonitor />}
        </div>
      </div>
    </div>
  );
}

// Component Sections
function SupplierDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border-l-4 border-green-600 bg-green-50 p-6 rounded-lg">
          <h4 className="font-bold text-slate-900 mb-2">Recent Activity</h4>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>✓ Avocado listing #fp001 received 3 new bids</li>
            <li>✓ Order #ord002 payment confirmed</li>
            <li>✓ DHL pickup scheduled for tomorrow</li>
          </ul>
        </div>
        <div className="border-l-4 border-blue-600 bg-blue-50 p-6 rounded-lg">
          <h4 className="font-bold text-slate-900 mb-2">Quick Actions</h4>
          <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium">
            Create New Listing
          </button>
        </div>
      </div>
    </div>
  );
}

function SupplierListings() {
  return (
    <div className="space-y-4">
      {mockListings.map((listing) => (
        <div key={listing.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-all">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-slate-900 mb-2">{listing.product} - {listing.grade}</h4>
              <p className="text-sm text-slate-600 mb-2">Quantity: {listing.quantity}</p>
              <p className="text-sm text-slate-600">Location: {listing.location}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">PICKUP WINDOW</p>
              <p className="text-sm font-medium text-slate-900 mb-3">{listing.pickupWindow}</p>
              <div className="flex gap-1 flex-wrap">
                {listing.certifications.map((cert) => (
                  <span key={cert} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 mb-1">AUCTION STATUS</p>
              <p className="text-lg font-bold text-green-600 mb-2">{listing.currentBid}</p>
              <p className="text-sm text-slate-600 mb-3">{listing.bids} active bids</p>
              <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200">
                View Auction
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SupplierOrders() {
  return (
    <div className="space-y-4">
      {mockOrders.map((order) => (
        <div key={order.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-all">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500 mb-1">PRODUCT</p>
              <p className="font-bold text-slate-900">{order.product}</p>
              <p className="text-sm text-slate-600">{order.quantity}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">BUYER</p>
              <p className="font-bold text-slate-900">{order.buyer}</p>
              <p className="text-sm text-green-600 font-medium">{order.price}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">TRACKING</p>
              <p className="font-mono text-sm text-slate-900">{order.tracking}</p>
              <p className="text-xs text-slate-500 mt-1">Delivery: {order.estimatedDelivery}</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 mb-3">
                {order.status}
              </span>
              <p className="text-xs text-slate-600">{order.paymentStatus}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SupplierAnalytics() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="border border-slate-200 rounded-lg p-6">
        <h4 className="font-bold text-slate-900 mb-4">Monthly Revenue</h4>
        <div className="h-40 bg-gradient-to-br from-green-100 to-green-50 rounded-lg flex items-center justify-center">
          <p className="text-slate-600">Chart placeholder</p>
        </div>
      </div>
      <div className="border border-slate-200 rounded-lg p-6">
        <h4 className="font-bold text-slate-900 mb-4">Top Buyers</h4>
        <ul className="space-y-3">
          <li className="flex justify-between"><span>UAE Import Co</span><strong>$18,500</strong></li>
          <li className="flex justify-between"><span>Middle East Traders</span><strong>$12,300</strong></li>
          <li className="flex justify-between"><span>Asian Importers</span><strong>$9,800</strong></li>
        </ul>
      </div>
    </div>
  );
}

function BuyerAuctionBrowser() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <input type="text" placeholder="Search avocados, tomatoes..." className="px-4 py-2 border border-slate-300 rounded-lg" />
        <select className="px-4 py-2 border border-slate-300 rounded-lg">
          <option>All Grades</option>
          <option>Export Grade</option>
          <option>Premium</option>
        </select>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">Filter</button>
      </div>
      {mockListings.map((listing) => (
        <div key={listing.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-all cursor-pointer">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <h4 className="font-bold text-slate-900 mb-2">{listing.product}</h4>
              <p className="text-sm text-slate-600">{listing.quantity}</p>
              <p className="text-xs text-slate-500">{listing.supplier}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">AUCTION ENDS</p>
              <p className="font-bold text-slate-900">in 2h 45m</p>
              <p className="text-sm text-green-600">{listing.bids} bids</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">CURRENT PRICE</p>
              <p className="text-2xl font-bold text-green-600">{listing.currentBid}</p>
              <p className="text-xs text-slate-500">{listing.pricePerKg}/kg</p>
            </div>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium h-fit">
              Place Bid
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function BuyerOrders() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <select className="px-4 py-2 border border-slate-300 rounded-lg">
          <option>All Orders</option>
          <option>Active</option>
          <option>Completed</option>
        </select>
      </div>
      {mockOrders.map((order) => (
        <div key={order.id} className="border border-slate-200 rounded-lg p-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500">ORDER ID</p>
              <p className="font-bold text-slate-900 font-mono">{order.id}</p>
              <p className="text-sm text-slate-600">{order.product}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">QUANTITY & PRICE</p>
              <p className="font-bold text-slate-900">{order.quantity}</p>
              <p className="text-lg font-bold text-green-600">{order.price}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">TRACKING</p>
              <p className="font-mono text-sm">{order.tracking}</p>
              <p className="text-xs text-slate-500">Arrives: {order.estimatedDelivery}</p>
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 mb-2">
                {order.status}
              </span>
              <button className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm hover:bg-slate-50">
                Track
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function BuyerShipmentTracking() {
  return (
    <div className="space-y-6">
      {mockOrders.map((order) => (
        <div key={order.id} className="border border-slate-200 rounded-lg p-6">
          <h4 className="font-bold text-slate-900 mb-4">Order {order.id}</h4>
          <div className="flex items-center justify-between mb-6 text-sm">
            <div className="text-center">
              <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">✓</div>
              <p className="text-slate-600">Picked Up</p>
            </div>
            <div className="flex-1 h-1 bg-green-600 mx-2"></div>
            <div className="text-center">
              <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">✓</div>
              <p className="text-slate-600">Cleared</p>
            </div>
            <div className="flex-1 h-1 bg-green-600 mx-2"></div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">✈️</div>
              <p className="text-slate-600">In Flight</p>
            </div>
            <div className="flex-1 h-1 bg-slate-300 mx-2"></div>
            <div className="text-center">
              <div className="w-10 h-10 bg-slate-300 text-slate-600 rounded-full flex items-center justify-center mx-auto mb-2">📦</div>
              <p className="text-slate-600">Delivery</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">Estimated delivery: {order.estimatedDelivery}</p>
        </div>
      ))}
    </div>
  );
}

function DHLPickupRequests() {
  return <div className="text-center py-8 text-slate-600">12 pending pickup requests ready for scheduling</div>;
}

function DHLInTransit() {
  return <div className="text-center py-8 text-slate-600">28 shipments currently in transit with real-time tracking</div>;
}

function DHLDelivered() {
  return <div className="text-center py-8 text-slate-600">All recent deliveries completed on schedule with 100% cold chain compliance</div>;
}

function AuctionMonitor() {
  return <div className="text-center py-8 text-slate-600">Monitoring 24 active auctions with real-time bid updates and compliance tracking</div>;
}

function SettlementsMonitor() {
  return <div className="text-center py-8 text-slate-600">Escrow payments being processed and released based on delivery confirmations</div>;
}

function ComplianceMonitor() {
  return <div className="text-center py-8 text-slate-600">All transactions logged with full audit trail and documentation storage</div>;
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
