import HeroSection from '../Components/HeroSection';
import OurServices from '../Components/OurServices';
import HowItWork from '../Components/HowItWork';
import OurGrowth from '../Components/OurGrowth';
import SmartFeature from '../Components/SmartFeature';
import Testimonials from '../Components/Testimonials';

const HomePage = ({ lang, selectedService, setSelectedService }) => {
  return (
    <div className="bg-[#f2f5ee]">
      <HeroSection
        lang={lang}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
      />
      <OurServices lang={lang} onSelectService={setSelectedService} />
      <HowItWork lang={lang} />
      <OurGrowth lang={lang} />
      <SmartFeature lang={lang} />
      <Testimonials lang={lang} />
    </div>
  );
};

export default HomePage;
