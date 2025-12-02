import { useState } from 'react';
import { TrendingUp, TrendingDown, Flame, ArrowUp } from 'lucide-react';

interface CryptoItem {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  icon: string;
}

const trendingData: CryptoItem[] = [
  { id: '1', symbol: 'BTC', name: 'Bitcoin', price: 91264, change: 5.2, icon: '/icon/btc.png' },
  { id: '2', symbol: 'ETH', name: 'Ethereum', price: 3629, change: 12.1, icon: '/icon/eth.png' },
  { id: '3', symbol: 'XRP', name: 'Ripple', price: 2.19, change: 8.5, icon: '/icon/xrp.png' },
  { id: '4', symbol: 'TRX', name: 'Solana', price: 140.53, change: -3.2, icon: '/icon/trx.png' },
  { id: '5', symbol: 'DOGE', name: 'Dogecoin', price: 0.15, change: 15.3, icon: '/icon/doge.png' },
  { id: '6', symbol: 'SOL', name: 'Cardano', price: 0.425, change: -1.5, icon: '/icon/sol.png' },
];


export default function TrendingSection() {
  const [activeTab, setActiveTab] = useState('trending');

  const tabs = [
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'gainers', label: 'Top Gainers', icon: TrendingUp },
    { id: 'losers', label: 'Top Losers', icon: TrendingDown },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Trending</h2>

          <div className="flex gap-2 sm:gap-4 border-b border-gray-200 mb-6">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 pb-3 px-2 font-semibold text-sm sm:text-base border-b-2 transition-colors ${activeTab === tab.id
                      ? 'text-emerald-500 border-emerald-500'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                    }`}
                >
                  <Icon size={20} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trendingData.map(crypto => (
           <div
  key={crypto.id}
  className="p-4 border border-gray-200 rounded-lg hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer"
>
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
        <img 
          src={crypto.icon} 
          alt={crypto.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div>
        <p className="font-semibold text-gray-900">{crypto.symbol}</p>
        <p className="text-xs text-gray-600">{crypto.name}</p>
      </div>
    </div>

    <div className="flex items-center gap-1">
      <ArrowUp 
        size={16} 
        className={`${crypto.change < 0 ? 'rotate-180 text-red-500' : 'text-emerald-500'}`} 
      />
      <span className={`${crypto.change < 0 ? 'text-red-500' : 'text-emerald-500'} font-semibold text-sm`}>
        {Math.abs(crypto.change)}%
      </span>
    </div>
  </div>

  {/* Price + Trade Image Row */}
  <div className="flex items-center justify-between">
    <p className="text-2xl font-bold text-gray-900">${crypto.price.toLocaleString()}</p>

    {/* Trade Image Here */}
    <img 
      src="\images\trade.svg"
      alt="trade chart"
      className="w-23 h-10 object-contain" 
    />
  </div>
</div>

          ))}
        </div>
      </div>
    </section>
  );
}