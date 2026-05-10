# Farm Monitoring Platform

An advanced agricultural technology (AgTech) solution for real-time farm monitoring using satellite NDVI data, weather forecasts, color-coded health status, offline capability, and professional agronomist advisory tools.

## Features Overview

### 1. Registration and Farm Mapping
- **Interactive Map Interface**: Draw farm boundaries directly on satellite base maps using Leaflet
- **Crop Type Selection**: Specify crop types (Maize, Beans, Rice) for crop-specific NDVI analysis
- **Automatic Coordinate Extraction**: Latitude/longitude auto-populate from boundary drawing

### 2. Simplified Farmer Dashboard
- **Color-Coded Health Status**:
  - 🟢 **Green**: Crops in optimal health (NDVI ≥ 0.6)
  - 🟡 **Yellow**: Crops require attention (0.3 < NDVI < 0.6)
  - 🔴 **Red**: Crops at critical risk (NDVI ≤ 0.3)
- **Crop-Specific Analysis**: Different NDVI thresholds based on crop type
- **Kinyarwanda Localization**: Full interface in English and Kinyarwanda
- **Simple NDVI Visualization**: 30-day trend history with easy-to-read charts

### 3. Offline-First Architecture
- **Dexie (IndexedDB) Local Storage**:
  - Cache farm data, NDVI history, and maps locally
  - Work offline in weak network coverage areas
  - Automatic sync when connection restored
- **Progressive Enhancement**: App works on mobile in field conditions

### 4. Climate Resilience Alerts
- **NDVI-Based Alerts**:
  - Low vegetation index detection
  - Rapid health decline warnings
  - Trend analysis
- **Weather Integration**:
  - High temperature alerts
  - Heavy rain forecasts
  - Correlate satellite data with weather predictions
- **Proactive Recommendations**:
  - Irrigation scheduling suggestions
  - Pest/disease risk alerts
  - Nutrient management tips

### 5. Agronomist Dashboard
- **Farm Monitoring Overview**: View all registered farms at a glance
- **Health Indicators**: See NDVI scores and color-coded status for each farm
- **Data-Driven Advisory**: Generate specific recommendations per farm
- **Professional Interface**: Access for agricultural extension officers
- **Detailed Reports**: Farm history, trend analysis, intervention history

## Technology Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MySQL
- **APIs**: Axios for external service integration
- **Middleware**: CORS for cross-origin requests

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **Mapping**: Leaflet + React Leaflet
- **Offline Storage**: Dexie (IndexedDB wrapper)
- **Internationalization**: i18next + react-i18next
- **Build Tool**: Vite
- **Styling**: CSS with mobile responsiveness

### External APIs
- **Satellite Data**: AgroMonitoring API (NDVI)
- **Weather Data**: OpenWeatherMap API

## Project Structure

```
climate/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   ├── farmRoutes.js
│   │   ├── alertRoutes.js
│   │   └── agronomistRoutes.js
│   ├── controllers/
│   │   └── farmController.js
│   ├── models/
│   │   └── farmModel.js
│   └── services/
│       ├── satelliteServices.js
│       └── weatherService.js
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── .env.example
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── styles.css
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   ├── FarmCard.jsx
│   │   │   ├── FarmMapDrawer.jsx
│   │   │   ├── HealthStatusCard.jsx
│   │   │   └── AlertsPanel.jsx
│   │   ├── pages/
│   │   │   ├── FarmListPage.jsx
│   │   │   ├── FarmDetailPage.jsx
│   │   │   ├── NewFarmPage.jsx
│   │   │   └── AgronomistDashboard.jsx
│   │   └── services/
│   │       ├── api.js
│   │       ├── offlineStorage.js
│   │       └── i18n.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- MySQL Server running
- API keys for:
  - AgroMonitoring (free tier available)
  - OpenWeatherMap (free tier available)

### Backend Setup

1. Navigate to backend:
   ```bash
   cd c:\climate\backend
   ```

2. Create `.env` from `.env.example`:
   ```bash
   copy .env.example .env
   ```

3. Update `.env` with your configuration:
   ```env
   HOST=localhost
   USER=root
   PASSWORD=
   DATABASE=farm_monitoring
   AGRO_API_KEY=your_key_here
   WEATHER_API_KEY=your_key_here
   PORT=3000
   ```

4. Create database and table:
   ```sql
   CREATE DATABASE farm_monitoring;
   USE farm_monitoring;
   
   CREATE TABLE farms (
     id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     longitude DECIMAL(10, 8),
     latitude DECIMAL(10, 8),
     size VARCHAR(100),
     owner_id VARCHAR(100),
     crop_type VARCHAR(50),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

5. Install and run:
   ```bash
   npm install
   npm run dev
   ```

Backend starts on `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend:
   ```bash
   cd c:\climate\frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

Frontend starts on `http://localhost:4173` (or shown in terminal)

## API Reference

### Farms Endpoint
```
GET /api/farms                    - List all farms
GET /api/farms/:id                - Get farm detail with NDVI
POST /api/farms                   - Create new farm
```

Request body for POST:
```json
{
  "farm_name": "My Farm",
  "latitude": -1.9536,
  "longitude": 29.8739,
  "size": "2 hectares",
  "owner_id": "farmer123",
  "crop_type": "maize"
}
```

### Alerts Endpoint
```
GET /api/alerts/:farm_id          - Get alerts for farm
POST /api/alerts/:farm_id/generate - Generate fresh alerts
```

### Agronomist Endpoint
```
GET /api/agronomist               - All farms with health
GET /api/agronomist/:id/advisory  - Farm advisory & recommendations
```

### Health Check
```
GET /api/health                   - API status
```

## Usage Guide

### For Farmers

1. **Register Farm**:
   - Click "Add Farm"
   - Draw boundaries on interactive map
   - Select crop type (Maize/Beans/Rice)
   - Submit to fetch satellite data

2. **View Health Status**:
   - See color-coded status on dashboard
   - View NDVI trend over 30 days
   - Check if crops need attention

3. **Get Alerts**:
   - Receive climate and NDVI-based alerts
   - Follow recommendations
   - Track irrigation schedule

4. **Offline Access**:
   - App caches data locally
   - View farms and NDVI when offline
   - Syncs automatically when reconnected

### For Agronomists

1. **Access Dashboard**:
   - Click "Agronomist" in navigation
   - View all registered farms

2. **Monitor Farms**:
   - See health status for each farm
   - Click to view detailed NDVI history
   - Compare farms across region

3. **Generate Advisory**:
   - Click farm to view detailed advisory
   - See personalized recommendations
   - Print or share with farmers

4. **Language Support**:
   - Switch between English and Kinyarwanda
   - Reach more farmers with localized interface

## Supported Languages
- 🇬🇧 **English** (en)
- 🇷🇼 **Kinyarwanda** (rw)

Toggle language using top-right selector.

## Crop-Specific NDVI Thresholds

| Crop | Healthy | Moderate | At Risk |
|------|---------|----------|---------|
| Maize | ≥ 0.60 | 0.40-0.60 | < 0.40 |
| Beans | ≥ 0.55 | 0.35-0.55 | < 0.35 |
| Rice | ≥ 0.65 | 0.45-0.65 | < 0.45 |

## Key Components

### FarmMapDrawer
Interactive Leaflet map for drawing farm boundaries with support for rectangles and polygons.

### HealthStatusCard
Color-coded health indicator with NDVI score and actionable message.

### AlertsPanel
Climate and NDVI alerts specific to each farm.

### AgronomistDashboard
Professional interface for monitoring multiple farms and generating advisory.

### OfflineStorage (Dexie)
Persistent local storage for farms, NDVI data, alerts, and map boundaries.

## Performance & Scalability

- **Efficient NDVI Caching**: 30-day NDVI history cached locally
- **Responsive UI**: Works smoothly on mobile and desktop
- **Offline-First**: Progressive enhancement for weak networks
- **Database Optimization**: Indexed queries on farm_id and owner_id

## Contributing

To extend the platform:

1. Add new crops with NDVI thresholds in `satelliteServices.js`
2. Integrate additional weather APIs in `weatherService.js`
3. Create specialized agronomist roles in backend
4. Add visualization charts with Chart.js or similar
5. Build mobile app with React Native

## Future Roadmap

- [ ] Mobile app with React Native
- [ ] Advanced yield prediction with ML
- [ ] Integration with soil moisture sensors
- [ ] Drone imagery support
- [ ] Farmer-to-farmer peer learning network
- [ ] SMS/WhatsApp alerts for offline farmers
- [ ] Multi-language support (French, Swahili)
- [ ] Video tutorials in local languages
- [ ] Real-time notification system

## Support & Contact

For issues, features, or questions:
- Check the troubleshooting guide
- Review API documentation
- Contact agricultural extension services

## License

MIT License - See LICENSE file for details

---

**Building a more resilient African agriculture through technology** 🌾
