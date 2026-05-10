import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { createFarm } from '../services/api';
import FarmMapDrawer from '../components/FarmMapDrawer';
import { offlineStorage } from '../services/offlineStorage';

export default function NewFarmPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    farm_name: '',
    longitude: '',
    latitude: '',
    size: '',
    owner_id: '',
    crop_type: 'maize'
  });
  const [boundary, setBoundary] = useState(null);
  const [status, setStatus] = useState(null);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleBoundaryDraw = (geoJson) => {
    setBoundary(geoJson);
    const bounds = geoJson.geometry.coordinates[0];
    setForm({
      ...form,
      latitude: bounds[0][1],
      longitude: bounds[0][0]
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'loading', message: 'Creating farm...' });

    try {
      const response = await createFarm(form);
      
      // Cache offline
      await offlineStorage.saveFarm(response.farm);
      await offlineStorage.cacheNDVI(response.farm.id, response.ndviHistory);
      if (boundary) {
        await offlineStorage.saveMapBoundary(response.farm.id, boundary);
      }

      setStatus({ type: 'success', message: 'Farm created successfully!' });
      navigate(`/farms/${response.farm.id}`);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>{t('addFarm')}</h1>
        <p>{t('drawBoundary')}</p>
      </div>

      <form className="form-panel" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>{t('drawBoundary')}</h3>
          <FarmMapDrawer onBoundaryDraw={handleBoundaryDraw} />
        </div>

        <label>
          {t('farms')}
          <input name="farm_name" value={form.farm_name} onChange={handleChange} required />
        </label>
        <label>
          {t('selectCrop')}
          <select name="crop_type" value={form.crop_type} onChange={handleChange}>
            <option value="maize">{t('maize')}</option>
            <option value="beans">{t('beans')}</option>
            <option value="rice">{t('rice')}</option>
          </select>
        </label>
        <label>
          {t('latitude')}
          <input name="latitude" value={form.latitude} onChange={handleChange} required type="number" step="any" />
        </label>
        <label>
          {t('longitude')}
          <input name="longitude" value={form.longitude} onChange={handleChange} required type="number" step="any" />
        </label>
        <label>
          {t('size')}
          <input name="size" value={form.size} onChange={handleChange} required />
        </label>
        <label>
          {t('owner')}
          <input name="owner_id" value={form.owner_id} onChange={handleChange} required />
        </label>

        <button type="submit" className="button">{t('createFarm')}</button>
        {status && <div className={`status ${status.type}`}>{status.message}</div>}
      </form>
    </section>
  );
}
