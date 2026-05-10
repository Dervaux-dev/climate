import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getFarmById } from '../services/api';
import HealthStatusCard from '../components/HealthStatusCard';
import AlertsPanel from '../components/AlertsPanel';
import { offlineStorage } from '../services/offlineStorage';

export default function FarmDetailPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const [farmData, setFarmData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const fetchFarmData = async () => {
      try {
        const data = await getFarmById(id);
        setFarmData(data);
        await offlineStorage.saveFarm(data.farm);
        await offlineStorage.cacheNDVI(data.farm.id, data.ndviHistory);
      } catch (err) {
        const cachedFarm = await offlineStorage.getFarm(parseInt(id));
        const cachedNDVI = await offlineStorage.getCachedNDVI(parseInt(id));
        
        if (cachedFarm) {
          setFarmData({
            farm: cachedFarm,
            ndviHistory: cachedNDVI?.data || [],
            health: cachedNDVI?.health || {}
          });
          setIsOffline(true);
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFarmData();
  }, [id]);

  if (loading) return <div className="status">{t('offline')}...</div>;
  if (error) return <div className="status error">{error}</div>;
  if (!farmData) return <div className="status">Farm not found.</div>;

  const { farm, ndviHistory, health } = farmData;

  return (
    <section className="page">
      <div className="page-header">
        <h1>{farm.name}</h1>
        <p>ID: {farm.id} {isOffline && <span className="badge offline">{t('offline')}</span>}</p>
      </div>
      
      <HealthStatusCard health={health} farm={farm} />
      
      <div className="detail-grid">
        <div className="panel">
          <h2>{t('farmInfo')}</h2>
          <p><strong>{t('owner')}:</strong> {farm.owner_id}</p>
          <p><strong>{t('cropType')}:</strong> {farm.crop_type}</p>
          <p><strong>{t('size')}:</strong> {farm.size}</p>
          <p><strong>{t('latitude')}:</strong> {farm.latitude}</p>
          <p><strong>{t('longitude')}:</strong> {farm.longitude}</p>
        </div>
        <div className="panel">
          <h2>{t('ndviHistory')}</h2>
          {ndviHistory && ndviHistory.length > 0 ? (
            <ul className="data-list">
              {ndviHistory.slice(-10).reverse().map((item) => (
                <li key={item.dt}>{new Date(item.dt * 1000).toLocaleDateString()} — {item.ndvi.toFixed(3)}</li>
              ))}
            </ul>
          ) : (
            <p>No NDVI history available for this farm.</p>
          )}
        </div>
      </div>

      <AlertsPanel farm_id={farm.id} />
    </section>
  );
}
