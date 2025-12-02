import { ArrowRight, TrendingUp } from 'lucide-react';

export default function EarningsSection() {
  const rewards = [
    { label: '24h Rewards', value: '$1.2M+', change: '+24%' },
    { label: 'Monthly Rewards', value: '$35M+', change: '+18%' },
    { label: 'Total Distributed', value: '$500M+', change: '+42%' },
    { label: 'Active Earners', value: '125K+', change: '+15%' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Earn Crypto Rewards</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Put your crypto to work and earn passive income. Earn rewards on your holdings while you hold.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {rewards.map((reward, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">{reward.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{reward.value}</p>
                  <p className="text-sm text-emerald-500 mt-1">{reward.change}</p>
                </div>
              ))}
            </div>

            <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center gap-2 text-lg">
              Start Earning <ArrowRight size={20} />
            </button>
          </div>

          <div className="h-96 sm:h-[500px] bg-gradient-to-br from-white-100 to-white-50 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-4"> <img
          src="\public\images\win.png"
          alt="Crypto background"
          className="w-full h-full object-cover"
        /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}