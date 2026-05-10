import { useEffect, useState } from 'react';
import { getFarms } from '../services/api';
import FarmCard from '../components/FarmCard';

export default function FarmListPage() {
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getFarms()
      .then((data) => setFarms(data.farms || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="status">Loading farms...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <section className="page">
      <div className="page-header">
        <h1>Farms</h1>
        <p>Monitor farm details and NDVI performance from your satellite data API.</p>
      </div>
      {farms.length === 0 ? (
        <div className="status">No farms found. Add a new farm to get started.</div>
      ) : (
        <div className="grid-list">
          {farms.map((farm) => (
            <FarmCard key={farm.id} farm={farm} />
          ))}
        </div>
      )}
    </section>
  );
}
