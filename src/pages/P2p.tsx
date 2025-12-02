import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

interface Advertiser {
  id: string;
  name: string;
  avatar: string;
  trades: number;
  completionRate: number;
  price: number;
  currency: string;
  available: number;
  limits: { min: number; max: number };
  paymentMethods: string[];
  tags?: string[];
}

const advertisers: Advertiser[] = [
  {
    id: '1',
    name: 'MHKex',
    avatar: 'M',
    trades: 0,
    completionRate: 0,
    price: 0.90,
    currency: 'USD',
    available: 145.000000,
    limits: { min: 20, max: 130 },
    paymentMethods: ['Alipay'],
  },
  {
    id: '2',
    name: 'fast-TradeCrypto',
    avatar: 'F',
    trades: 5,
    completionRate: 100,
    price: 0.99,
    currency: 'USD',
    available: 50.033332,
    limits: { min: 1, max: 49 },
    paymentMethods: ['Alipay', 'WeChat'],
  },
  {
    id: '3',
    name: '-DILAN-',
    avatar: 'D',
    trades: 173,
    completionRate: 86,
    price: 1.00,
    currency: 'USD',
    available: 5566.189261,
    limits: { min: 100, max: 5566 },
    paymentMethods: ['Bank of Georgia', 'TBC Bank'],
    tags: ['verified'],
  },
  {
    id: '4',
    name: 'Genesis_BC',
    avatar: 'G',
    trades: 58,
    completionRate: 87,
    price: 1.00,
    currency: 'USD',
    available: 193.940262,
    limits: { min: 20, max: 193 },
    paymentMethods: ['Alipay'],
  },
  {
    id: '5',
    name: 'Jcpuffy',
    avatar: 'J',
    trades: 208,
    completionRate: 98,
    price: 1.00,
    currency: 'USD',
    available: 27.065454,
    limits: { min: 1, max: 27 },
    paymentMethods: ['Alipay'],
  },
  {
    id: '6',
    name: 'MingfengReliable',
    avatar: 'M',
    trades: 48,
    completionRate: 97,
    price: 1.00,
    currency: 'USD',
    available: 1304.997875,
    limits: { min: 30, max: 1000 },
    paymentMethods: ['Alipay', 'WeChat'],
  },
  {
    id: '7',
    name: 'MOUGHNI',
    avatar: 'M',
    trades: 58,
    completionRate: 74,
    price: 1.00,
    currency: 'USD',
    available: 271.525251,
    limits: { min: 10, max: 271 },
    paymentMethods: ['Alipay'],
  },
  {
    id: '8',
    name: 'Monz84',
    avatar: 'M',
    trades: 47,
    completionRate: 100,
    price: 1.00,
    currency: 'USD',
    available: 891.539613,
    limits: { min: 10, max: 500 },
    paymentMethods: ['Alipay'],
  },
  {
    id: '9',
    name: 'gaoshanadi',
    avatar: 'G',
    trades: 13,
    completionRate: 81,
    price: 1.00,
    currency: 'USD',
    available: 1.000000,
    limits: { min: 1, max: 1 },
    paymentMethods: ['Cash in Person'],
  },
  {
    id: '10',
    name: 'BtcMasterEth',
    avatar: 'B',
    trades: 9,
    completionRate: 100,
    price: 1.01,
    currency: 'USD',
    available: 2117.244052,
    limits: { min: 500, max: 2100 },
    paymentMethods: ['TBC Bank'],
    tags: ['verified'],
  },
];

export default function P2P() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [selectedCurrency, setSelectedCurrency] = useState('USDT');
  const [selectedFiat, setSelectedFiat] = useState('USD');
  const [paymentMethod, setPaymentMethod] = useState('All Methods');
  const [advertiserFilter, setAdvertiserFilter] = useState('All Advertisers');

  const getAvatarBg = (letter: string) => {
    const colors: { [key: string]: string } = {
      M: 'bg-blue-500',
      F: 'bg-green-500',
      D: 'bg-emerald-500',
      G: 'bg-purple-500',
      J: 'bg-blue-400',
      B: 'bg-indigo-500',
    };
    return colors[letter] || 'bg-gray-500';
  };

  return (
    <div className="pt-20 pb-16 bg-white min-h-screen">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">P2P Trading</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm text-gray-700 transition-colors">
            <span>Support</span>
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <div className="flex gap-2 border-b border-gray-200 pb-3">
            <button
              onClick={() => setActiveTab('buy')}
              className={`px-4 py-2 font-semibold text-sm transition-colors ${
                activeTab === 'buy'
                  ? 'bg-emerald-500 text-white rounded'
                  : 'text-gray-700 hover:text-emerald-500'
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setActiveTab('sell')}
              className={`px-4 py-2 font-semibold text-sm transition-colors ${
                activeTab === 'sell'
                  ? 'bg-gray-200 text-gray-900 rounded'
                  : 'text-gray-700 hover:text-emerald-500'
              }`}
            >
              Sell
            </button>
          </div>

          <div className="flex gap-2 border-l border-gray-300 pl-4">
            <button className={`px-3 py-1 text-sm font-medium rounded ${
              selectedCurrency === 'USDT'
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}>
              USDT
            </button>
            <button className={`px-3 py-1 text-sm font-medium rounded ${
              selectedCurrency === 'BTC'
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}>
              BTC
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-xs text-gray-600 mb-2">Enter amount</label>
            <input
              type="text"
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-2">USD</label>
            <button className="w-full px-3 py-2 border border-gray-200 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-between">
              <span>USD</span>
              <ChevronDown size={16} />
            </button>
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-2">All Methods</label>
            <button className="w-full px-3 py-2 border border-gray-200 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-between">
              <span>All Methods</span>
              <ChevronDown size={16} />
            </button>
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-2">All Advertisers</label>
            <button className="w-full px-3 py-2 border border-gray-200 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-between">
              <span>All Advertisers</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600">
                    Advertisers (Completion rate)
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">Price</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600">Available | Limits</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600">Payment Method</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">Trade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {advertisers.map((advertiser) => (
                  <tr key={advertiser.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${getAvatarBg(advertiser.avatar)} flex items-center justify-center text-white font-semibold text-sm`}>
                          {advertiser.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-gray-900 flex items-center gap-1">
                            {advertiser.name}
                            {advertiser.tags?.includes('verified') && (
                              <span className="text-emerald-500" title="Verified">✓</span>
                            )}
                          </p>
                          <p className="text-xs text-gray-600">
                            Trades: {advertiser.trades} | {advertiser.completionRate}%
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-bold text-sm text-gray-900">{advertiser.price.toFixed(2)} {advertiser.currency}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-xs text-gray-600">
                        <span className="text-emerald-600 font-medium">Available</span> {advertiser.available.toLocaleString()} {advertiser.currency}
                      </p>
                      <p className="text-xs text-gray-600">
                        <span>Limits</span> {advertiser.limits.min} - {advertiser.limits.max} {advertiser.currency}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-1">
                        {advertiser.paymentMethods.map((method, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-emerald-600 font-medium"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded text-xs font-semibold transition-colors">
                        Buy {selectedCurrency}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between py-4 px-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2">
              <button className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100" disabled>
                &lt;
              </button>
              <button className="px-3 py-1 bg-emerald-500 text-white rounded text-sm font-medium">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">3</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">4</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">5</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">6</button>
              <button className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">&gt;</button>
            </div>
          </div>
        </div>

        <div className="fixed bottom-8 right-8 bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-colors">
          <MessageCircle size={24} />
        </div>
      </div>
    </div>
  );
}