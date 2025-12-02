import { Apple, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="pt-24 pb-16 sm:pt-32 sm:pb-20 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0" style={{ backgroundColor: '#000' }}>
        <img
          src="\images\bg-9eaeba8b.svg"
          alt="Crypto background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900/60"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Connecting you to the
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
                {' '}POWER OF CRYPTO
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed">
              Trade the world's most popular cryptocurrencies with low fees on a secure, easy-to-use platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg shadow-lg shadow-emerald-500/50">
                Get Started
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg">
                Learn More
              </button>
            </div>
          </div>

          {/* Mobile Phone Mockup with Video */}
          {/* Mobile Phone Mockup (Hide on mobile) */}
          <div className="hidden sm:flex relative h-96 md:h-[500px] items-center justify-center">

            {/* Phone Container */}
           <div className="relative w-full max-w-xs">

  <div className="relative bg-black rounded-[3rem] p-2 shadow-2xl border-[3px] border-gray-800">

    {/* Notch */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-2xl z-10"></div>

    {/* Screen */}
    <div className="relative bg-black rounded-[2.3rem] overflow-hidden aspect-[9/15] flex flex-col">

      {/* CENTER SMALL VIDEO (image removed) */}
      <div className="relative flex-1 flex items-center justify-center">
        <video
          src="\images\logo-99f1d73e.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-[65%] rounded-2xl shadow-xl"
        />
      </div>

      {/* Download Buttons */}
      <div className="bg-black px-4 py-5 flex items-center justify-center gap-3">

        <a className="flex flex-col items-center bg-gray-900 hover:bg-gray-800 rounded-xl p-3 border border-gray-700 flex-1">
          <Apple className="w-6 h-6 text-white mb-1" />
          <div className="text-[9px] text-gray-400 text-center">App Store</div>
        </a>

        <a className="flex flex-col items-center bg-gray-900 hover:bg-gray-800 rounded-xl p-3 border border-gray-700 flex-1">
          <Play className="w-6 h-6 text-white mb-1" />
          <div className="text-[9px] text-gray-400 text-center">Google Play</div>
        </a>

        <a className="flex flex-col items-center bg-gray-900 hover:bg-gray-800 rounded-xl p-3 border border-gray-700 flex-1">
          <svg
            className="w-6 h-6 text-white mb-1"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17.6 9.48l1.43-2.49a.35.35 0 0 0-.13-.48.36.36 0 0 0-.48.13l-1.47 2.56A9.06 9.06 0 0 0 12 8c-1.73 0-3.35.5-4.75 1.36L5.78 6.64a.35.35 0 0 0-.48-.13.36.36 0 0 0-.13.48l1.43 2.49A8.94 8.94 0 0 0 3 15h18a8.94 8.94 0 0 0-3.4-5.52zM7 17a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
          </svg>
          <div className="text-[9px] text-gray-400 text-center">Android</div>
        </a>

      </div>
    </div>

    {/* Glow */}
    <div className="absolute inset-0 bg-emerald-500/30 blur-3xl scale-90 -z-10"></div>
  </div>

</div>


          </div>

        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl"></div>
    </section>
  );
}