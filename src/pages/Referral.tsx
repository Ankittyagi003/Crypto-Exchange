import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'What rewards will I get by referring friends?',
    answer: 'After an invitation is sent to friends to trade, regular users will share a 30% commission with their invitee and unlock Mystery Boxes each worth up to 100 USD, while users who have joined the Poloniex Space Traveller will get a further reward with their invitee.',
  },
  {
    question: 'How much commission can I earn by referring friends?',
    answer: 'Through your referral link, you can invite an unlimited number of friends to register and trade on Poloniex. The more invitees, the higher your referral commissions, and there\'s no upper limit.',
  },
  {
    question: 'How long will Poloniex\'s referral program last?',
    answer: 'Poloniex is currently running a long-term incentive program with no specific end date. In the event of any changes or termination, the platform will notify users in advance and safeguard the rights and interests of every participant.',
  },
];

export default function Refer() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  return (
    <div className="pt-16 pb-16 bg-white">
      <div className="max-w-full mx-auto">
        <div className="bg-gray-900 text-white px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
                  Refer friends and earn easily
                </h1>
                <p className="text-gray-400 text-lg mb-8">
                  Earn commissions from your invitees' trades
                </p>

                <div className="flex gap-4 mb-8 flex-wrap">
                  <button className="bg-green-400 text-gray-900 px-6 py-3 rounded font-semibold text-sm hover:bg-green-500 transition-colors flex items-center gap-2">
                    Invite Now
                    <ArrowRight size={16} />
                  </button>
                  <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded font-semibold text-sm transition-colors flex items-center gap-2">
                    View rules
                    <ArrowRight size={16} />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                    🪙
                  </div>
                  <span className="text-gray-300">
                    <span className="text-green-400 font-bold">$3,357,029.50</span> commissions have been refunded to users
                  </span>
                  <button className="text-orange-400 hover:text-orange-300 text-xs font-medium flex items-center gap-1">
                    📊 View leaderboard
                  </button>
                </div>
              </div>

              <div className="hidden md:block relative h-80 flex items-center justify-end">
                <div className="text-6xl absolute right-0">🪙🪙🪙</div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="text-5xl">💵</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Get referral link
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Log in and obtain your referral link/referral code to share with your community, followers, or other channels for increased publicity and exposure.
                </p>
              </div>

              <div className="relative">
                <div className="text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="text-5xl">📱</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Refer friends to register
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Your friend has accepted your invitation, registered using your referral link/referral code , and performed trades.
                  </p>
                </div>
                <div className="hidden md:block absolute -right-8 top-1/2 transform -translate-y-1/2">
                  <div className="text-gray-300 text-2xl">→</div>
                </div>
              </div>

              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="text-5xl">💚</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Get commission rewards
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  For each trade your invitee completes, you'll earn a commission of up to <span className="font-semibold text-gray-900">60%</span> on their trading fees, while they'll also receive a rebate of <span className="font-semibold text-gray-900">18%</span> on the same fees.
                </p>
              </div>
            </div>

            <div className="text-center mt-16 mb-20">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                More Benefits <span className="text-yellow-500">≫</span>
              </h2>
            </div>

            <div className="max-w-2xl mx-auto bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 border border-green-200 mb-20">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="text-4xl">🎁</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Win $711 in Welcome Bonus
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Your friends who successfully sign up on Poloniex can unlock a reward of $100. Each time they complete a Beginner Task, they can earn a lucky draw entry. The lucky draw boasts a top prize of up to $500.
                  </p>
                  <button className="text-green-600 hover:text-green-700 font-semibold text-sm mt-4 flex items-center gap-2">
                    View more <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
                FAQs <span className="text-yellow-500">≫</span>
              </h2>

              <div className="space-y-4 max-w-3xl">
                {faqItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-colors"
                  >
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === idx ? null : idx)}
                      className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-left font-semibold text-gray-900">
                        {item.question}
                      </span>
                      <ChevronDown
                        size={20}
                        className={`text-gray-600 transition-transform flex-shrink-0 ${
                          expandedFAQ === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFAQ === idx && (
                      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button className="text-green-600 hover:text-green-700 font-semibold text-sm mt-6">
                View more
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 text-white px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🚀</div>
                <div>
                  <h3 className="text-2xl font-bold">Poloniex Space Traveller</h3>
                  <p className="text-gray-400 text-sm">
                    Up to <span className="text-green-400 font-semibold">60%</span> commission waiting for you to unlock!
                  </p>
                </div>
              </div>
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded font-semibold whitespace-nowrap transition-colors">
                Join us now!
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}