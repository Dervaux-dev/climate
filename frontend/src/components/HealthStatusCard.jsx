import { useTranslation } from 'react-i18next';

const colorMap = {
  green: '#10b981',
  yellow: '#f59e0b',
  red: '#ef4444',
  gray: '#9ca3af'
};

export default function HealthStatusCard({ health, farm }) {
  const { t } = useTranslation();

  const statusLabel = {
    Green: t('healthy'),
    Yellow: t('caution'),
    Red: t('critical'),
    'No data': t('offline')
  }[health?.label] || health?.label;

  return (
    <div className="health-card" style={{ borderLeftColor: colorMap[health?.color] }}>
      <div className="health-status">
        <div className="status-dot" style={{ backgroundColor: colorMap[health?.color] }}></div>
        <h3>{statusLabel}</h3>
      </div>
      <p className="health-score">NDVI: {health?.score ? health.score.toFixed(3) : 'N/A'}</p>
      <p className="health-message">{health?.message}</p>
      <div className="farm-crop-info">
        <span className="badge">{farm?.crop_type}</span>
      </div>
    </div>
  );
}
