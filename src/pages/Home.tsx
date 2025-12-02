import HeroSection from '../components/HeroSection';
import TrendingSection from '../components/TrendingSection';
import FeaturesSection from '../components/FeaturesSection';
import EarningsSection from '../components/EarningsSection';
import SecuritySection from '../components/SecuritySection';
// import NFTSection from '../components/NFTSection';
import CommunitySection from '../components/CommunitySection';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <div className="pt-16">
      <HeroSection />
      <TrendingSection />
      <FeaturesSection />
      <EarningsSection />
      <SecuritySection />
      {/* <NFTSection /> */}
      <CommunitySection />
      <CTASection />
    </div>
  );
}