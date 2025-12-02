import { useState, useEffect } from 'react';
import { Search, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TrendingUp, TrendingDown, Flame } from 'lucide-react';

interface CryptoData {
  id: string;
  symbol: string;
  price: number;
  change24h: number;
  highLow: string;
  volume: string;
  marketCap?: string;
  isFavorite?: boolean;
}

const cryptoData: CryptoData[] = [
  { id: '1', symbol: 'BTC/USDT', price: 91243.47, change24h: 1.20, highLow: '92,911.53 / 90,654.28', volume: '$224.31M', isFavorite: true },
  { id: '2', symbol: 'ETH/USDT', price: 3657.33, change24h: 1.67, highLow: '3,097.98 / 2,995.57', volume: '$137.90M', isFavorite: true },
  { id: '3', symbol: 'XRP/USDT', price: 2.2326, change24h: 1.48, highLow: '2.2745 / 2.1669', volume: '$41.87M', isFavorite: true },
  { id: '4', symbol: 'DOGE/USDT', price: 0.152824, change24h: -0.21, highLow: '0.155485 / 0.144568', volume: '$16.06M', isFavorite: false },
  { id: '5', symbol: 'USDT/USDC', price: 0.99964, change24h: 0.02, highLow: '0.99964 / 0.99877', volume: '$225.62K', isFavorite: false },
  { id: '6', symbol: 'TRX/USDT', price: 0.28015, change24h: 0.59, highLow: '0.28167 / 0.27852', volume: '$11.12M', isFavorite: true },
  { id: '7', symbol: 'SOL/USDT', price: 140.687, change24h: -0.67, highLow: '143.688 / 138.584', volume: '$55.23M', isFavorite: true },
  { id: '8', symbol: 'LTC/USDT', price: 85.509, change24h: -1.82, highLow: '87.813 / 84.504', volume: '$5.69M', isFavorite: false },
  { id: '9', symbol: 'SHIB/USDT', price: 0.03831, change24h: 1.53, highLow: '0.03941 / 0.03607', volume: '$3.12M', isFavorite: true },
  { id: '10', symbol: 'USDT/USDC', price: 1.00000, change24h: 0.00, highLow: '1.00000 / 0.99999', volume: '$27.60K', isFavorite: false },
  { id: '11', symbol: 'BCH/USDT', price: 541.32, change24h: 1.23, highLow: '544.94 / 530.84', volume: '$16.03M', isFavorite: false },
  { id: '12', symbol: 'ADA/USDT', price: 0.42988, change24h: -0.31, highLow: '0.43902 / 0.41132', volume: '$7.40M', isFavorite: false },
  { id: '13', symbol: 'BNB/USDT', price: 897.67, change24h: -0.80, highLow: '907.83 / 880.46', volume: '$20.41M', isFavorite: false },
  { id: '14', symbol: 'ETC/USDT', price: 13.930, change24h: -0.33, highLow: '14.111 / 13.670', volume: '$4.42M', isFavorite: false },
  { id: '15', symbol: 'XMR/USDT', price: 405.73, change24h: 3.51, highLow: '417.00 / 390.03', volume: '$6.36M', isFavorite: false },
  { id: '16', symbol: 'PEPE/USDT', price: 0.03474800, change24h: 1.57, highLow: '0.03468462 / 0.03458031', volume: '$5.53M', isFavorite: false },
  { id: '17', symbol: 'ZEC/USDT', price: 467.00, change24h: -7.21, highLow: '510.33 / 447.74', volume: '$109.86M', isFavorite: false },
  { id: '18', symbol: 'XLM/USDT', price: 0.2583, change24h: 2.01, highLow: '0.2627 / 0.2505', volume: '$5.73M', isFavorite: false },
  { id: '19', symbol: 'BTC/USDC', price: 92001.02, change24h: 1.66, highLow: '92,800.00 / 89,374.33', volume: '$8.10K', isFavorite: false },
  { id: '20', symbol: 'DASH/USDT', price: 58.65, change24h: -0.32, highLow: '65.48 / 57.21', volume: '$9.34M', isFavorite: false },
  { id: '21', symbol: 'POL/USDT', price: 0.13666, change24h: -0.82, highLow: '0.14013 / 0.13566', volume: '$2.32M', isFavorite: false },
  { id: '22', symbol: 'DOT/USDT', price: 2.340, change24h: -0.17, highLow: '2.390 / 2.293', volume: '$1.59M', isFavorite: false },
  { id: '23', symbol: 'AVAX/USDT', price: 15.028, change24h: 0.54, highLow: '15.291 / 14.721', volume: '$5.58M', isFavorite: false },
  { id: '24', symbol: 'FLOKI/USDT', price: 0.00005090, change24h: 2.23, highLow: '0.00005263 / 0.00004897', volume: '$2.06M', isFavorite: false },
  { id: '25', symbol: 'LINK/USDT', price: 13.3688, change24h: -0.30, highLow: '13.5754 / 13.1136', volume: '$6.54M', isFavorite: false },
  { id: '26', symbol: 'NFT/USDT', price: 0.03871, change24h: 0.19, highLow: '0.03941 / 0.03853', volume: '$4.21M', isFavorite: false },
  { id: '27', symbol: 'ETH/USDC', price: 3095.17, change24h: 2.71, highLow: '3,095.17 / 3,025.12', volume: '$2.69K', isFavorite: false },
  { id: '28', symbol: 'SUN/USDT', price: 0.0211033, change24h: -0.47, highLow: '0.02136770 / 0.02111064', volume: '$5.85M', isFavorite: false },
  { id: '29', symbol: 'AIBRD/USDT', price: 0.05748, change24h: -4.20, highLow: '0.06000 / 0.05748', volume: '$84.13', isFavorite: false },
  { id: '30', symbol: 'ATOM/USDT', price: 2.498, change24h: -1.03, highLow: '2.556 / 2.464', volume: '$1.82M', isFavorite: false },
];

const overviewCards = [
  { icon: '✨', title: 'New Listing', data: [
    { symbol: 'GUA/USDT', price: 0.1242, change: 468.09 },
    { symbol: 'IFS/USDT', price: 0.0042302, change: 456.00 },
    { symbol: '寿桃多酱/USDT', price: 0.00135, change: -15.24 }
  ]},
  { icon: '📈', title: 'Top Gainers', data: [
    { symbol: 'IFS/USDT', price: 0.0042471, change: 493.58 },
    { symbol: 'GUA/USDT', price: 0.1228, change: 477.10 },
    { symbol: '寿桃多酱/USDT', price: 0.058609, change: -28.31 }
  ]},
  { icon: '🔥', title: 'Trending', data: [
    { symbol: 'BTC/USDT', price: 91243.69, change: 1.20 },
    { symbol: 'ETH/USDT', price: 3657.33, change: 1.67 },
    { symbol: 'XRP/USDT', price: 2.1928, change: 1.48 }
  ]},
];

export default function Markets() {
  const [activeTab, setActiveTab] = useState('Favorites');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(cryptoData);

  useEffect(() => {
    const filtered = cryptoData.filter(crypto => {
      if (activeTab === 'Favorites' && !crypto.isFavorite) return false;
      if (searchQuery) {
        return crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
    setFilteredData(filtered);
  }, [activeTab, searchQuery]);

  const categories = ['Favorites', 'Spot', 'Futures'];
  const filters = ['USDT/BTC', 'NEW', 'BTC', 'AI', 'SOL', 'MEME', 'INFRASTRUCTURE', 'TRX', 'SUNPUMP', 'ORDINALS', 'MARGIN', 'MASTERNODES', 'SMART CONTRACT'];

  return (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {overviewCards.map((card, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{card.icon}</span>
                <h3 className="font-semibold text-gray-900">{card.title}</h3>
              </div>
              <div className="space-y-3">
                {card.data.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-900">{item.symbol}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">{item.price}</span>
                      <span className={item.change >= 0 ? 'text-emerald-500 font-semibold' : 'text-red-500 font-semibold'}>
                        {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4 border-b border-gray-200 pb-3">
            <h1 className="text-3xl font-bold text-gray-900">Markets</h1>
            <span className="text-gray-500">Opportunities</span>
            <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">Hot</span>
          </div>

          <div className="flex items-center gap-2 mb-4 border-b border-gray-200 pb-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === cat
                    ? 'text-emerald-500 border-b-2 border-emerald-500 -mb-3'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
            {filters.map(filter => (
              <button
                key={filter}
                className="px-3 py-1.5 text-xs font-medium bg-gray-50 hover:bg-gray-100 rounded whitespace-nowrap border border-gray-200"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600">Pair</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">Price</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">24h Change</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">24h High/Low</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">Volume</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredData.map((crypto, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Star
                          size={16}
                          className={crypto.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
                        <span className="font-semibold text-sm">{crypto.symbol}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-medium text-sm">{crypto.price.toLocaleString()}</td>
                    <td className={`py-3 px-4 text-right font-semibold text-sm ${
                      crypto.change24h >= 0 ? 'text-emerald-500' : 'text-red-500'
                    }`}>
                      {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-gray-600">{crypto.highLow}</td>
                    <td className="py-3 px-4 text-right text-sm font-medium text-gray-700">{crypto.volume}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="text-xs text-gray-500 hover:text-emerald-500 font-medium">Info</button>
                        <button className="bg-emerald-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-emerald-600">
                          Trade
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between py-4 px-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-40">
                <ChevronLeft size={18} />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search Markets"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}