import { Link } from 'react-router-dom';

export default function FarmCard({ farm }) {
  return (
    <article className="farm-card">
      <div>
        <h3>{farm.name}</h3>
        <p>ID: {farm.id}</p>
        <p>Owner: {farm.owner_id}</p>
        <p>Location: {farm.latitude}, {farm.longitude}</p>
        <p>Size: {farm.size}</p>
        <p>Status: {farm.healthStatus || 'Review NDVI'}</p>
      </div>
      <Link to={`/farms/${farm.id}`} className="button button-small">
        View details
      </Link>
    </article>
  );
}
