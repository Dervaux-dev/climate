import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const colorMap = {
  green: '#10b981',
  yellow: '#f59e0b',
  red: '#ef4444',
  gray: '#9ca3af'
};

export default function AgronomistDashboard() {
  const { t } = useTranslation();
  const [farms, setFarms] = useState([]);
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFarms = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/agronomist');
        if (!response.ok) throw new Error('Failed to load farms');
        const data = await response.json();
        setFarms(data.farms || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFarms();
  }, []);

  const handleFarmSelect = async (farm) => {
    setSelectedFarm(farm);
    try {
      const response = await fetch(`http://localhost:3000/api/agronomist/${farm.id}/advisory`);
      if (response.ok) {
        const data = await response.json();
        setAdvisory(data);
      }
    } catch (err) {
      console.error('Error fetching advisory:', err);
    }
  };

  if (loading) return <div className="status">Loading farm data...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <section className="page">
      <div className="page-header">
        <h1>Agronomist Dashboard</h1>
        <p>Monitor and provide recommendations for all registered farms</p>
      </div>

      <div className="agronomist-layout">
        <div className="farms-list-panel">
          <h2>Farms Under Monitoring</h2>
          <div className="farms-grid">
            {farms.map((farm) => (
              <div
                key={farm.id}
                className="farm-monitor-card"
                onClick={() => handleFarmSelect(farm)}
                style={{
                  borderLeftColor: colorMap[farm.health?.color] || colorMap.gray,
                  cursor: 'pointer',
                  opacity: selectedFarm?.id === farm.id ? 1 : 0.8
                }}
              >
                <div className="monitor-header">
                  <h4>{farm.name}</h4>
                  <div className="health-indicator" style={{ backgroundColor: colorMap[farm.health?.color] || colorMap.gray }}></div>
                </div>
                <p><strong>Crop:</strong> {farm.crop_type}</p>
                <p><strong>NDVI:</strong> {farm.health?.score?.toFixed(3) || 'N/A'}</p>
                <p><strong>Status:</strong> {farm.health?.label || 'Unknown'}</p>
              </div>
            ))}
          </div>
        </div>

        {selectedFarm && advisory && (
          <div className="advisory-panel">
            <h2>Advisory for {selectedFarm.name}</h2>
            <div className="advisory-content">
              <div className="advisory-section">
                <h3>Current Status</h3>
                <div className="health-indicator-large" style={{ backgroundColor: colorMap[advisory.health?.color] || colorMap.gray }}></div>
                <p className="health-label">{advisory.health?.label || 'Unknown'}</p>
                <p className="health-score">NDVI Score: {advisory.health?.score?.toFixed(3) || 'N/A'}</p>
              </div>

              <div className="advisory-section">
                <h3>Situation</h3>
                <p className="advisory-text">{advisory.advisory}</p>
              </div>

              <div className="advisory-section">
                <h3>Recommendation</h3>
                <p className="recommendation-text">{advisory.recommendation}</p>
              </div>

              <div className="farm-details">
                <h3>Farm Details</h3>
                <table>
                  <tbody>
                    <tr>
                      <td>Farm ID:</td>
                      <td>{selectedFarm.id}</td>
                    </tr>
                    <tr>
                      <td>Owner:</td>
                      <td>{selectedFarm.owner_id}</td>
                    </tr>
                    <tr>
                      <td>Size:</td>
                      <td>{selectedFarm.size}</td>
                    </tr>
                    <tr>
                      <td>Latitude:</td>
                      <td>{selectedFarm.latitude}</td>
                    </tr>
                    <tr>
                      <td>Longitude:</td>
                      <td>{selectedFarm.longitude}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
