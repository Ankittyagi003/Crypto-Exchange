import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Markets from './pages/Markets';
import Buy from './pages/Buy';
import Trade from './pages/Trade';
import Earn from './pages/Earn';
import NFT from './pages/NFT';
import Referral from './pages/Referral';
import P2P from './pages/P2p';



function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/markets" element={<Markets />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/trade/BTC_USDT" element={<Trade />} />
        <Route path="/earn" element={<Earn />} />
        <Route path="/nft" element={<NFT />} />
         <Route path="/p2p" element={<P2P />} />
         <Route path="/referral" element={<Referral />} />


      </Routes>
      <Footer />
    </div>
  );
}

export default App;
