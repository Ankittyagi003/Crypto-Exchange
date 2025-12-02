import { Shield, Clock, Headphones } from 'lucide-react';

interface SecurityFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: SecurityFeature[] = [
  {
    icon: (
      <img 
        src="/icon/secure.png" 
        alt="shield"
        className="w-10 h-10 object-contain"
      />
    ),
    title: 'Secure and Stable',
    description: 'Your assets are protected with industry-leading security measures and cold storage',
  },
  {
    icon: (
      <img 
        src="/icon/sutable.png" 
        alt="support"
        className="w-10 h-10 object-contain"
      />
    ),
    title: '24 / 7 Support',
    description: 'Get help anytime with our dedicated support team available round the clock',
  },
  {
    icon: (
      <img 
        src="/icon/vip.png" 
        alt="vip"
        className="w-10 h-10 object-contain"
      />
    ),
    title: 'VIP Service',
    description: 'Premium support and dedicated account managers for high-volume traders',
  },
];


export default function SecuritySection() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
          The Most Trusted Exchange as Always
        </h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
          Trade with confidence knowing your assets are protected by the industry's leading security standards
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}