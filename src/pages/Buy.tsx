
import React, { useState } from 'react';
import { ChevronDown, Info, Clock, CreditCard, Wallet, Twitter, Send, MessageCircle, Mail } from 'lucide-react';

export default function Buy() {
    const [payAmount, setPayAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('mercuryo');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  return (
   <div className="min-h-screen bg-gray-50 flex flex-col pt-16">
      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex items-center space-x-8 mb-8 border-b border-gray-200">
          <button className="text-gray-900 font-semibold pb-4 border-b-2 border-gray-900">
            Buy Crypto
          </button>
          <button className="text-gray-500 pb-4 hover:text-gray-900 transition">Sell Crypto</button>
          <button className="text-gray-500 pb-4 flex items-center space-x-2 hover:text-gray-900 transition">
            <Clock className="w-4 h-4" />
            <span>History</span>
          </button>
          <button className="text-gray-500 pb-4 flex items-center space-x-2 hover:text-gray-900 transition">
            <Info className="w-4 h-4" />
            <span>Support</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Payment Section */}
          <div className="space-y-6">
            {/* Exchange Widget */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Pay</label>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-3 hover:bg-gray-200 transition">
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">$</div>
                      <span className="font-semibold">USD</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <input
                      type="text"
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      placeholder="11.6000—17389.3000"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
                    <div className="transform rotate-90 text-gray-600 text-xl">⇄</div>
                  </button>
                </div>

                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Receive</label>
                  <button className="flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-3 hover:bg-gray-200 transition w-full sm:w-auto">
                    <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold">₮</div>
                    <span className="font-semibold">USDT</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 text-gray-900">Select payment method</h2>
              
              {/* Mercuryo */}
              <div style={{borderWidth:'1px'}}
                onClick={() => setSelectedPayment('mercuryo')}
                className={`border-2 rounded-lg p-4 mb-4 cursor-pointer transition ${
                  selectedPayment === 'mercuryo'
                    ? 'border-emerald-500'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Wallet className="w-6 h-6 text-gray-700" />
                    <span className="font-semibold text-gray-900">MERCURYO</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className=""><img 
  src="\images\shopping_15449783.png"
  alt="Mastercard"
  className="w-10 h-auto"
/>
</div>
                    <div className="w-8 h-5 bg-gray-200 rounded text-blue-600 text-xs flex items-center justify-center font-bold">VISA</div>
                    <CreditCard className="w-5 h-5 text-gray-500" />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
                  <span className="text-gray-600">Est. arrival time : &gt; 2 min</span>
                  <span className="text-gray-900">
                    FEE : <span className="text-orange-600 font-semibold">3.95%</span>
                  </span>
                </div>
                <div className="mt-2 flex items-center space-x-1 text-xs text-orange-600">
                  <span>👍</span>
                  <span className="font-semibold">Recommended</span>
                </div>
              </div>

              {/* Simplex */}
              <div style={{borderWidth:'1px'}}
                onClick={() => setSelectedPayment('simplex')}
                className={`border-2 rounded-lg p-4 cursor-pointer transition ${
                  selectedPayment === 'simplex'
                    ? 'border-emerald-500'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center text-white text-xs font-bold">S</div>
                    <span className="font-semibold text-gray-900">SIMPLEX</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className=""><img 
  src="\images\shopping_15449783.png"
  alt="Mastercard"
  className="w-10 h-auto"
/></div>
                    <div className="w-8 h-5 bg-gray-200 rounded text-blue-600 text-xs flex items-center justify-center font-bold">VISA</div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
                  <span className="text-gray-600">Est. arrival time : &gt; 5 min</span>
                  <span className="text-gray-900">
                    FEE : <span className="text-emerald-600 font-semibold">3.5%-5%</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-2 mb-6">
                <Info className="w-5 h-5 text-teal-500" />
                <h2 className="text-lg font-semibold text-gray-900">Order Details</h2>
              </div>

              {/* Empty State */}
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded"></div>
                </div>
                <p className="text-gray-500 text-sm">Please enter an amount first</p>
              </div>

              {/* Disclaimer */}
              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">Disclaimer</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  You are leaving Poloniex and will be redirected to Mercuryo, a licensed financial institution
                  that provides credit/debit card payment service as a third party. Any risk that occurs during
                  the use of the service shall be borne by Mercuryo. Please read and agree to the{' '}
                  <a href="#" className="text-emerald-600 hover:underline">Terms of Use</a> before proceeding.
                </p>
                <p className="text-xs text-gray-600">
                  If you have any questions or suggestions on credit card margin payment, please contact{' '}
                  <a href="#" className="text-emerald-600 hover:underline">Mercuryo customer support</a>
                </p>
              </div>

              {/* Terms Checkbox */}
              <div className="mt-6">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  />
                  <span className="text-sm text-gray-700">
                    I have read and agree to the Terms of Use
                  </span>
                </label>
              </div>

              {/* Submit Section */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-700">You will get</span>
                  <span className="text-2xl font-bold text-gray-900">-- USDT</span>
                </div>
                <button
                  disabled={!agreedToTerms}
                  className={`w-full py-3 rounded-lg font-semibold transition ${
                    agreedToTerms
                      ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                      : 'bg-gray-300 text-white cursor-not-allowed'
                  }`}
                >
                  Submit
                </button>
              </div>
            </div>

            {/* Illustration */}
            {/* <div className="hidden lg:block">
              <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-8 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">💳</div>
                  <p className="text-gray-600 text-sm">Secure & Fast Transactions</p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </main>
    </div>


  );
}