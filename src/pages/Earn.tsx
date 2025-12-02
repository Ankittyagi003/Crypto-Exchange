import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, FileText } from 'lucide-react';

export default function Earn() {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedFaq, setExpandedFaq] = useState(1);

  const faqs = [
    {
      id: 1,
      question: 'What is Polo Earn?',
      answer: 'Polo Earn, launched by Poloniex, provides users with multiple earning offerings for their cryptocurrencies and helps them increase their crypto holdings. Products include Flexible, Fixed, and Staking.'
    },
    {
      id: 2,
      question: 'When does reward calculation start?',
      answer: 'Reward calculation typically starts after your subscription is confirmed.'
    },
    {
      id: 3,
      question: 'When will rewards be distributed?',
      answer: 'Rewards are distributed according to the specific product terms.'
    },
    {
      id: 4,
      question: 'What are the redemption rules?',
      answer: 'Redemption rules vary by product type and are detailed in each product\'s terms.'
    },
    {
      id: 5,
      question: 'Why are my rewards not reinvested into Earn products when Auto-Earn is on?',
      answer: 'Auto-Earn requires specific conditions to be met for automatic reinvestment.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-black text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="flex-1">
              <div className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                <span>📊</span>
                <span>Earn</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Grow Your Crypto with Passive Returns
              </h1>
              <p className="text-gray-400 text-lg">
                100+ cryptocurrencies are waiting to help maximize your wealth
              </p>
            </div>
            
            {/* Login Box */}
            <div className="w-full lg:w-80 bg-gray-900 rounded-lg p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-green-500 rounded"></div>
                <span className="font-bold text-lg">POLONIEX</span>
              </div>
              <p className="text-gray-300 mb-4">Log in to view your holdings</p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg transition-colors">
                Log In
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Search Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`pb-2 font-medium ${
                activeTab === 'all'
                  ? 'text-black border-b-2 border-green-500'
                  : 'text-gray-500'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('staking')}
              className={`pb-2 font-medium ${
                activeTab === 'staking'
                  ? 'text-black border-b-2 border-green-500'
                  : 'text-gray-500'
              }`}
            >
              Staking
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" className="rounded" />
            <span className="text-sm">Match My Assets</span>
          </label>
          
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search coin"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            />
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden md:grid md:grid-cols-4 gap-4 pb-4 border-b border-gray-200 text-sm text-gray-600">
          <div>Coin</div>
          <div>Est. APY ▲</div>
          <div>Duration</div>
          <div>Action</div>
        </div>

        {/* No Records State */}
        <div className="flex flex-col items-center justify-center py-20">
          <div className="relative mb-4">
            <FileText className="w-16 h-16 text-gray-300" />
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <span className="text-white text-xl">✕</span>
            </div>
          </div>
          <p className="text-gray-500">No records</p>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-left">
                    {faq.id}. {faq.question}
                  </span>
                  {expandedFaq === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                
                {expandedFaq === faq.id && (
                  <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}