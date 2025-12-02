import { Twitter, Youtube, Send, MessageCircle, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 mb-12">
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">About Poloniex</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">News</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Proof of Reserves</a></li>
              <li><a href="#" className="hover:text-white transition">Bug Bounty</a></li>
              <li><a href="#" className="hover:text-white transition">Download</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Products</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">Buy Crypto</a></li>
              <li><a href="#" className="hover:text-white transition">P2P</a></li>
              <li><a href="#" className="hover:text-white transition">Convert</a></li>
              <li><a href="#" className="hover:text-white transition">Futures Trading</a></li>
              <li><a href="#" className="hover:text-white transition">Grid Trading</a></li>
              <li><a href="#" className="hover:text-white transition">Copy Trading</a></li>
              <li><a href="#" className="hover:text-white transition">NFT</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Services</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">Fees</a></li>
              <li><a href="#" className="hover:text-white transition">API</a></li>
              <li><a href="#" className="hover:text-white transition">Sub Accounts</a></li>
              <li><a href="#" className="hover:text-white transition">Referral</a></li>
              <li><a href="#" className="hover:text-white transition">Become Partner</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Support</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">Online Support</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Information</a></li>
              <li><a href="#" className="hover:text-white transition">Media Guide</a></li>
              <li><a href="#" className="hover:text-white transition">Token Listing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Trade</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">BTC/USDT</a></li>
              <li><a href="#" className="hover:text-white transition">ETH/USDT</a></li>
              <li><a href="#" className="hover:text-white transition">TRX/USDT</a></li>
              <li><a href="#" className="hover:text-white transition">XRP/USDT</a></li>
              <li><a href="#" className="hover:text-white transition">DOGE/USDT</a></li>
              <li><a href="#" className="hover:text-white transition">SOL/USDT</a></li>
              <li><a href="#" className="hover:text-white transition">LTC/USDT</a></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm">Start Crypto</h3>
            <button className="bg-white text-gray-900 px-4 py-2 rounded font-semibold text-xs hover:bg-gray-100 transition mb-4 w-full">
              Sign Up
            </button>
            <div className=" rounded p-2 ">
    <img
      src="\images\img1758701071417.png"   // <-- apni QR image ka path yahan lagao
      alt="QR Code"
      className="w-full h-full object-contain"
    />
  
</div>

          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="font-bold text-white">POLONIEX</span>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-300 hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="text-gray-300 hover:text-white transition"><Youtube size={20} /></a>
              <a href="#" className="text-gray-300 hover:text-white transition"><Send size={20} /></a>
              <a href="#" className="text-gray-300 hover:text-white transition"><MessageCircle size={20} /></a>
              <a href="#" className="text-gray-300 hover:text-white transition"><Github size={20} /></a>
              <a href="#" className="text-gray-300 hover:text-white transition"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-6 border-t border-gray-800 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition">User Agreement</a>
            <span className="hidden sm:inline">•</span>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <span className="hidden sm:inline">•</span>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
            <span className="hidden sm:inline">•</span>
            <a href="#" className="hover:text-white transition">Legal Disclosure</a>
            <span className="hidden sm:inline">•</span>
            <span>© Poloniex 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
}