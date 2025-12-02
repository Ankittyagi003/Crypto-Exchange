import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-r from-emerald-500 to-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Start Your Crypto Journey Now
        </h2>
        <p className="text-lg sm:text-xl text-emerald-100 max-w-2xl mx-auto mb-8">
          Join millions of users trading on the world's most trusted cryptocurrency exchange
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white hover:bg-gray-100 text-emerald-600 font-bold py-3 px-8 rounded-lg transition-colors text-lg">
            Sign Up Now
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-emerald-600 text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg flex items-center justify-center gap-2">
            Learn More <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}