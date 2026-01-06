interface TourCardProps {
  title: string;
  description: string;
  image: string;
}

export default function TourCard({ title, description, image }: TourCardProps) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '10px', overflow: 'hidden', width: '300px', margin: '20px', textAlign: 'center' }}>
      <img src={image} alt={title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      <h3 style={{ padding: '10px 0' }}>{title}</h3>
      <p style={{ padding: '0 10px 20px 10px' }}>{description}</p>
    </div>
  );
}
