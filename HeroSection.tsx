export default function HeroSection() {
  return (
    <section style={{
      height: '70vh',
      backgroundImage: 'url(/images/safari-hero.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      textAlign: 'center'
    }}>
      <div>
        <h1 style={{ fontSize: '3rem' }}>Discover Uganda's Wild Beauty</h1>
        <p style={{ fontSize: '1.5rem', marginTop: '10px' }}>Luxury Safaris & Memorable Journeys</p>
      </div>
    </section>
  );
}
