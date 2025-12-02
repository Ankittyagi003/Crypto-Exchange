import { Menu, X, ChevronDown, Bell, Settings, Share2, Volume2, Globe } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(null);
  const location = useLocation();

  // ----------------------------
  // MAIN NAV ITEMS
  // ----------------------------
  const navItems = [
    { label: 'Buy Crypto', path: '/buy', dropdown: true },
    { label: 'Markets', path: '/markets', badge: 'Hot' },
    { label: 'Trade', path: '/trade/BTC_USDT', dropdown: true },
    // { label: 'P2P', path: '/p2p', dropdown: false },

    { label: 'Derivatives', path: '/derivatives', dropdown: true },
    { label: 'Earn', path: '/earn', dropdown: false },

    { label: 'Explore', path: '/explore', dropdown: true },
    // { label: 'NFT', path: '/nft', icon: true },
  ];

  // ----------------------------
  // BUY CRYPTO DROPDOWN ITEMS
  // ----------------------------
  const buyCryptoDropdown = [
    { label: "Buy with Card", path: "/buy" },
    // { label: "Convert", path: "/buy/convert" },
    { label: "P2P Trading", path: "/p2p" },  // ← YOUR REQUIRED LINK
  ];

  // ----------------------------
  // EXPLORE DROPDOWN ITEMS
  // ----------------------------
  const exploreDropdown = [
    // { label: "Leaderboard", path: "/leaderboard" },
    // { label: "Support", path: "/support" },
    { label: "Referral", path: "/referral" },
  ];

   const tradeDropdown = [
    // { label: "Leaderboard", path: "/leaderboard" },
    // { label: "Support", path: "/support" },
    { label: "Spot", path: "/trade/BTC_USDT" },
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0">
            <div className="flex items-center justify-center w-6 h-6 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded">
              <span className="text-white font-bold text-xs">P</span>
            </div>
            <span className="font-bold text-base text-gray-900 hidden sm:inline">POLONIEX</span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-6 flex-1 ml-8">
            {navItems.map(item => (
              <div key={item.path} className="relative group">
                <Link
                  to={item.path}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap ${
                    location.pathname === item.path
                      ? 'text-emerald-500'
                      : 'text-gray-700 hover:text-emerald-500'
                  }`}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown size={16} />}
                  {item.badge && (
                    <span className="bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded ml-1">
                      {item.badge}
                    </span>
                  )}
                </Link>

                {/* ---------------------- */}
                {/* BUY CRYPTO DROPDOWN */}
                {/* ---------------------- */}
                {item.dropdown && item.label === "Buy Crypto" && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-50">
                    {buyCryptoDropdown.map(sub => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}

                {/* EXPLORE DROPDOWN */}
                {item.dropdown && item.label === "Explore" && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-50">
                    {exploreDropdown.map(sub => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}


                 {item.dropdown && item.label === "Trade" && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-50">
                    {tradeDropdown.map(sub => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* RIGHT BUTTONS */}
          <div className="flex items-center gap-2 sm:gap-4">
             <button className="bg-emerald-500 text-white px-4 py-1.5 rounded text-xs sm:text-sm font-semibold hover:bg-emerald-600 transition-colors">
              Sign Up
            </button>

            <button className="border border-emerald-500 bg-white text-emerald-600 px-4 py-1.5 rounded text-xs sm:text-sm font-semibold hover:bg-emerald-50 transition-colors">
              Log In
            </button>

            <button className="hidden md:block p-2 hover:bg-gray-100 rounded text-gray-600 hover:text-gray-900">
              <Settings size={18} />
            </button>
            <button className="hidden md:block p-2 hover:bg-gray-100 rounded text-gray-600 hover:text-gray-900">
              <Bell size={18} />
            </button>
            {/* <button className="hidden md:block p-2 hover:bg-gray-100 rounded text-gray-600 hover:text-gray-900">
              <Volume2 size={18} />
            </button> */}
            {/* <button className="hidden md:block p-2 hover:bg-gray-100 rounded text-gray-600 hover:text-gray-900">
              <Share2 size={18} />
            </button> */}

            <button className="flex items-center gap-1 px-2 py-1.5 hover:bg-gray-100 rounded text-sm text-gray-700">
              <Globe size={16} />
              <span className="hidden sm:inline text-xs">EN/USD</span>
              <ChevronDown size={14} />
            </button>

           
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* -------------------------- */}
        {/* MOBILE MENU + DROPDOWNS */}
        {/* -------------------------- */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200">
            <nav className="flex flex-col gap-2 pt-4">

              {navItems.map(item => (
                <div key={item.path}>
                  <button
                    onClick={() =>
                      item.dropdown
                        ? setMobileDropdownOpen(mobileDropdownOpen === item.label ? null : item.label)
                        : setMobileMenuOpen(false)
                    }
                    className="w-full flex items-center justify-between text-gray-700 hover:text-emerald-500 font-medium text-sm py-2 px-2"
                  >
                    <span>{item.label}</span>
                    {item.dropdown && <ChevronDown size={16} />}
                  </button>

                  {/* MOBILE — BUY CRYPTO DROPDOWN */}
                  {mobileDropdownOpen === item.label && item.label === "Buy Crypto" && (
                    <div className="pl-4">
                      {buyCryptoDropdown.map(sub => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-2 text-sm text-gray-600 hover:text-emerald-500"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* MOBILE — EXPLORE DROPDOWN */}
                  {mobileDropdownOpen === item.label && item.label === "Explore" && (
                    <div className="pl-4">
                      {exploreDropdown.map(sub => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-2 text-sm text-gray-600 hover:text-emerald-500"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
