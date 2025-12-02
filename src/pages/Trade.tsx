import React, { useState } from 'react';
import { ChevronDown, HelpCircle, RefreshCw, Settings, BarChart2, TrendingUp } from 'lucide-react';

export default function Trade() {
  const [orderType, setOrderType] = useState('buy');
  const [tradeMode, setTradeMode] = useState('Limit');
  const [activeTab, setActiveTab] = useState('orderBook');
  const [activeBottomTab, setActiveBottomTab] = useState('openOrders');
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar with Trading Pair Info */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">⭐</span>
            <span className="font-bold">--</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold">--</span>
          </div>
          <div className="flex gap-6 text-xs text-gray-500">
            <div>
              <div className="text-gray-400">24h Change</div>
              <div>--</div>
            </div>
            <div>
              <div className="text-gray-400">24h High</div>
              <div>--</div>
            </div>
            <div>
              <div className="text-gray-400">24h Low</div>
              <div>--</div>
            </div>
            <div>
              <div className="text-gray-400">24h Volume(฿)</div>
              <div>--</div>
            </div>
            <div>
              <div className="text-gray-400">24h Volume(₮)</div>
              <div>--</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Trading Layout */}
      <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)]">
        {/* Left Section - Chart */}
        <div className="flex-1 bg-white border-r border-gray-200">
          {/* Chart Header */}
          <div className="border-b border-gray-200 px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="font-medium">BTC/USDT</span>
                <div className="flex items-center gap-2 text-sm">
                  <button className="px-2 py-1 hover:bg-gray-100 rounded">Line</button>
                  <button className="px-2 py-1 hover:bg-gray-100 rounded">15m</button>
                  <button className="px-2 py-1 hover:bg-gray-100 rounded">1h</button>
                  <button className="px-2 py-1 bg-gray-100 rounded">4h</button>
                  <button className="px-2 py-1 hover:bg-gray-100 rounded">1D</button>
                  <button className="px-2 py-1 hover:bg-gray-100 rounded flex items-center gap-1">
                    1W <ChevronDown className="w-3 h-3" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <TrendingUp className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <BarChart2 className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <button className="px-3 py-1 hover:bg-gray-100 rounded">TradingView</button>
                <button className="px-3 py-1 hover:bg-gray-100 rounded">Depth</button>
              </div>
            </div>
          </div>

          {/* Chart Area */}
          <div className="h-[400px] lg:h-[calc(100%-60px)] flex items-center justify-center bg-white">
            <div className="text-center text-gray-300">
              <div className="w-16 h-16 mx-auto mb-4">
                <svg viewBox="0 0 64 64" fill="currentColor">
                  <path d="M32 8L8 24v24l24 16 24-16V24L32 8zm0 8l16 12v16L32 56 16 44V28l16-12z" opacity="0.3"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section - Order Book */}
        <div className="w-full lg:w-80 bg-white border-r border-gray-200">
          <div className="border-b border-gray-200">
            <div className="flex items-center px-4 py-3">
              <button
                onClick={() => setActiveTab('orderBook')}
                className={`px-4 py-2 font-medium ${activeTab === 'orderBook' ? 'text-black border-b-2 border-green-500' : 'text-gray-500'}`}
              >
                Order Book
              </button>
              <button
                onClick={() => setActiveTab('marketTrades')}
                className={`px-4 py-2 font-medium ${activeTab === 'marketTrades' ? 'text-black border-b-2 border-green-500' : 'text-gray-500'}`}
              >
                Market Trades
              </button>
            </div>
            
            {/* Order Book View Options */}
            <div className="flex items-center justify-center gap-2 px-4 py-2 border-t border-gray-100">
              <button className="p-1 hover:bg-gray-100 rounded">
                <div className="flex flex-col gap-0.5">
                  <div className="h-1 w-4 bg-green-500"></div>
                  <div className="h-1 w-4 bg-green-500"></div>
                  <div className="h-1 w-4 bg-green-500"></div>
                </div>
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <div className="flex flex-col gap-0.5">
                  <div className="h-1 w-4 bg-red-500"></div>
                  <div className="h-1 w-4 bg-red-500"></div>
                  <div className="h-1 w-4 bg-red-500"></div>
                </div>
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <div className="flex flex-col gap-0.5">
                  <div className="h-1 w-4 bg-green-500"></div>
                  <div className="h-1 w-4 bg-gray-300"></div>
                  <div className="h-1 w-4 bg-red-500"></div>
                </div>
              </button>
            </div>
          </div>

          {/* Order Book Header */}
          <div className="grid grid-cols-3 gap-2 px-4 py-2 text-xs text-gray-500 border-b border-gray-100">
            <div>Price(--)</div>
            <div className="text-right">Amount(--)</div>
            <div className="text-right">Total(--)</div>
          </div>

          {/* Order Book Rows */}
          <div className="text-xs">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="grid grid-cols-3 gap-2 px-4 py-1.5 hover:bg-gray-50">
                <div className="text-gray-600">--</div>
                <div className="text-right text-gray-600">--</div>
                <div className="text-right text-gray-600">--</div>
              </div>
            ))}
          </div>

          {/* Current Price */}
          <div className="px-4 py-3 bg-gray-50 border-y border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold">--</span>
              <button className="text-green-600 text-sm hover:underline">More</button>
            </div>
          </div>

          {/* Sell Orders */}
          <div className="text-xs">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="grid grid-cols-3 gap-2 px-4 py-1.5 hover:bg-gray-50">
                <div className="text-gray-600">--</div>
                <div className="text-right text-gray-600">--</div>
                <div className="text-right text-gray-600">--</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Trading Panel */}
        <div className="w-full lg:w-96 bg-white">
          {/* Buy/Sell Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setOrderType('buy')}
              className={`flex-1 py-3 font-medium ${orderType === 'buy' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Buy
            </button>
            <button
              onClick={() => setOrderType('sell')}
              className={`flex-1 py-3 font-medium ${orderType === 'sell' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Sell
            </button>
          </div>

          <div className="p-4">
            {/* Auto Borrow Toggle */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600">Auto Borrow</span>
              <label className="relative inline-block w-10 h-6">
                <input type="checkbox" className="opacity-0 w-0 h-0" />
                <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 rounded-full transition-all"></span>
              </label>
            </div>

            {/* Trade Mode Selector */}
            <div className="flex items-center gap-2 mb-4 text-sm">
              <button
                onClick={() => setTradeMode('Limit')}
                className={`px-3 py-1 rounded ${tradeMode === 'Limit' ? 'bg-gray-100 text-black' : 'text-gray-600'}`}
              >
                Limit
              </button>
              <button
                onClick={() => setTradeMode('Market')}
                className={`px-3 py-1 rounded ${tradeMode === 'Market' ? 'bg-gray-100 text-black' : 'text-gray-600'}`}
              >
                Market
              </button>
              <button className="px-3 py-1 rounded text-gray-600 flex items-center gap-1">
                TP/SL <ChevronDown className="w-3 h-3" />
              </button>
              <button className="p-1">
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Price Input */}
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">Price</label>
              <input
                type="text"
                placeholder="Price"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
              />
            </div>

            {/* Amount Input */}
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">Amount</label>
              <input
                type="text"
                placeholder="Amount"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
              />
            </div>

            {/* Available Balance */}
            <div className="flex items-center justify-between mb-4 text-sm">
              <span className="text-gray-600">Available</span>
              <span className="flex items-center gap-1">
                -- <RefreshCw className="w-3 h-3 text-green-600" />
              </span>
            </div>

            {/* Percentage Slider */}
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                {['0%', '25%', '50%', '75%', '100%'].map((pct) => (
                  <button key={pct} className="w-3 h-3 rounded-full bg-gray-300 hover:bg-green-500"></button>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">Total</label>
              <input
                type="text"
                placeholder="Total"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
              />
            </div>

            {/* Advanced Options */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-1 text-sm text-gray-600 mb-4"
            >
              Advanced <ChevronDown className="w-3 h-3" />
            </button>

            {/* Login/Signup Button */}
            <button className="w-full py-3 border-2 border-green-600 text-green-600 rounded font-medium hover:bg-green-50 mb-4">
              Log in or sign up
            </button>

            {/* Assets Section */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-medium mb-3">Assets</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    <span className="text-gray-600">-- Available</span>
                  </span>
                  <span>--</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    <span className="text-gray-600">-- Available</span>
                  </span>
                  <span>--</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button className="flex-1 py-2 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50">
                  Deposit
                </button>
                <button className="flex-1 py-2 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50">
                  Buy Crypto
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Open Orders */}
      <div className="bg-white border-t border-gray-200">
        <div className="flex items-center gap-6 px-4 border-b border-gray-200">
          <button
            onClick={() => setActiveBottomTab('openOrders')}
            className={`py-3 font-medium border-b-2 ${activeBottomTab === 'openOrders' ? 'border-green-500 text-black' : 'border-transparent text-gray-600'}`}
          >
            Open Orders
          </button>
          <button
            onClick={() => setActiveBottomTab('orderHistory')}
            className={`py-3 font-medium border-b-2 ${activeBottomTab === 'orderHistory' ? 'border-green-500 text-black' : 'border-transparent text-gray-600'}`}
          >
            Order History
          </button>
          <button
            onClick={() => setActiveBottomTab('tradeHistory')}
            className={`py-3 font-medium border-b-2 ${activeBottomTab === 'tradeHistory' ? 'border-green-500 text-black' : 'border-transparent text-gray-600'}`}
          >
            Trade History
          </button>
          <button
            onClick={() => setActiveBottomTab('assets')}
            className={`py-3 font-medium border-b-2 ${activeBottomTab === 'assets' ? 'border-green-500 text-black' : 'border-transparent text-gray-600'}`}
          >
            Assets
          </button>
        </div>

        <div className="px-4 py-3">
          <div className="flex items-center gap-4 text-sm mb-4">
            <button className="px-3 py-1 bg-gray-100 rounded">
              Limit | Market(0)
            </button>
            <button className="px-3 py-1 hover:bg-gray-100 rounded">
              TP/SL(0)
            </button>
            <button className="px-3 py-1 hover:bg-gray-100 rounded">
              Trailing Stop(0)
            </button>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm">
              <button className="flex items-center gap-2 text-gray-600">
                Cancel orders of the current trading pair <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="rounded" />
              Hide Other Pairs
            </label>
          </div>

          {/* Unavailable Connection State */}
          <div className="flex flex-col items-center justify-center py-12">
            <div className="flex items-center gap-2 text-red-600 mb-8">
              <div className="flex gap-1">
                <div className="w-1 h-4 bg-red-600"></div>
                <div className="w-1 h-4 bg-red-600"></div>
                <div className="w-1 h-4 bg-red-600"></div>
              </div>
              <span className="text-sm">Unavailable connection</span>
            </div>
            
            <div className="text-center">
              <button className="text-green-600 hover:underline">Log in</button>
              <span className="text-gray-600 mx-2">or</span>
              <button className="text-green-600 hover:underline">sign up</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}