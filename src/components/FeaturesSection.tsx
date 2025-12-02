import { BarChart3, Zap, Globe } from 'lucide-react';

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

const features: Feature[] = [
  {
    id: '1',
    title: 'Trade all the trending assets',
    description: 'Access 400+ cryptocurrencies including Bitcoin, Ethereum, and more',
    icon: <BarChart3 size={32} className="text-emerald-500" />,
    image: '/public/images/assets.png', // Replace with your image path
  },
  {
    id: '2',
    title: 'Help with Poloniex Features',
    description: 'Get support for futures trading, margin trading, and advanced features',
    icon: <Zap size={32} className="text-emerald-500" />,
    image: '/public/images/magnet.png', // Replace with your image path
  },
  {
    id: '3',
    title: 'Cross Margin Trading',
    description: 'Maximize your trading potential with cross margin capabilities',
    icon: <Globe size={32} className="text-emerald-500" />,
    image: '/public/images/pandel.png', // Replace with your image path
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your one-stop shop for crypto trading
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to trade, invest, and manage your cryptocurrency portfolio
          </p>
        </div>

        <div className="space-y-16">
          {features.map((feature, idx) => (
            <div 
              key={feature.id} 
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>
                <button className="text-emerald-500 hover:text-emerald-600 font-semibold flex items-center gap-2 transition-colors">
                  Learn more →
                </button>
              </div>
              
              {/* Image Container */}
              <div className={`relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg ${
                idx % 2 === 1 ? 'lg:order-1' : ''
              }`}>
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                {/* Optional Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}