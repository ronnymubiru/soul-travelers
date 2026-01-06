import HeroSection from '../components/HeroSection';
import TourCard from '../components/TourCard';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <section style={{ textAlign: 'center', margin: '50px 20px' }}>
        <h2>Our Featured Tours</h2>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
          <TourCard title="Gorilla Trekking in Bwindi" description="Experience mountain gorillas up close." image="/images/tour1.jpg" />
          <TourCard title="Safari in Queen Elizabeth" description="Lions, elephants & more in Uganda." image="/images/tour1.jpg" />
        </div>
      </section>
    </div>
  );
}
