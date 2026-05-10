import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function AlertsPanel({ farm_id }) {
  const { t } = useTranslation();
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/alerts/${farm_id}`);
        if (response.ok) {
          const data = await response.json();
          setAlerts(data.alerts || []);
        }
      } catch (error) {
        console.error('Error fetching alerts:', error);
      }
    };

    fetchAlerts();
  }, [farm_id]);

  return (
    <div className="alerts-panel">
      <h3>{t('alerts')}</h3>
      {alerts.length === 0 ? (
        <p className="no-alerts">No active alerts for this farm.</p>
      ) : (
        <ul className="alerts-list">
          {alerts.map((alert) => (
            <li key={alert.id} className={`alert-item alert-${alert.severity}`}>
              <div className="alert-icon">⚠️</div>
              <div>
                <strong>{alert.type}</strong>
                <p>{alert.message}</p>
                <small>{new Date(alert.created_at).toLocaleDateString()}</small>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
