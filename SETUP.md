# Farm Monitoring Platform - Setup & Running Guide

## Prerequisites
- Node.js (v16+)
- MySQL Server (v5.7+)
- npm or yarn

## Database Setup

### 1. Create the Database
```bash
mysql -u root -p
mysql> CREATE DATABASE urumuri CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
mysql> EXIT;
```

### 2. Initialize Tables
```bash
mysql -u root -p urumuri < backend/schema.sql
```

### 3. Verify Connection
The backend will test the connection on startup. If successful, you should see:
```
Connected to database
```

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and update with your local values:
```bash
cp .env.example .env
```

Edit `backend/.env`:
```
HOST=localhost
USER=root
PASSWORD=          # Leave empty if using localhost with no password
DATABASE=urumuri
AGRO_API_KEY=<your_agromonitoring_api_key>
WEATHER_API_KEY=<your_openweathermap_api_key>
PORT=3000
```

### 3. Start the Backend
```bash
npm run dev
# or for production:
npm start
```

Expected output:
```
Connected to database
Server is running on port http://localhost:3000
```

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment (Optional)
The frontend has a default API base URL of `http://localhost:3000/api/farms`

If you need to change it, create `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:3000/api/farms
```

### 3. Start Development Server
```bash
npm run dev
# Application will be available at http://localhost:5173
```

### 4. Build for Production
```bash
npm run build
# Output in frontend/dist/
```

## API Endpoints

### Farms
- `GET /api/farms` - Get all farms with health summaries
- `GET /api/farms/:id` - Get farm details with NDVI history
- `POST /api/farms` - Create a new farm

**POST /api/farms Request Body:**
```json
{
  "farm_name": "Farm Name",
  "owner_id": "Owner ID",
  "latitude": -1.9536,
  "longitude": 29.8739,
  "size": "2 hectares",
  "crop_type": "maize"  // or "beans", "rice"
}
```

### Alerts
- `GET /api/alerts/:farm_id` - Get alerts for a farm
- `POST /api/alerts/:farm_id/generate` - Generate/refresh alerts for a farm

### Agronomist
- `GET /api/agronomist` - Get all farms with health data for agronomist
- `GET /api/agronomist/:farm_id/advisory` - Get advisory recommendations for a farm

## Features

### Farmer Dashboard
- **Farm List**: View all registered farms with their crop types and locations
- **Farm Details**: NDVI scores, 30-day history, farm information
- **Add Farm**: Interactive map-based farm registration with boundary drawing
- **Offline Mode**: Cached data accessible without internet

### Agronomist Dashboard
- **Farm Monitoring**: Overview of all farms with health indicators
- **Color-Coded Status**: Green (healthy), Yellow (caution), Red (critical)
- **Recommendations**: Data-driven advisory for each farm

### Multilingual Support
- English (EN)
- Kinyarwanda (RW)

### Climate Alerts
- NDVI-based alerts (low vegetation, rapid decline)
- Weather-based alerts (high temperature, heavy rain)
- Specific recommendations per crop type

## Running the Full Stack

### Option 1: Separate Terminals
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

### Option 2: Using Concurrently (Optional)
Install concurrently in the root:
```bash
npm install -D concurrently
```

Create a root `package.json`:
```json
{
  "scripts": {
    "dev": "concurrently \"npm -C backend run dev\" \"npm -C frontend run dev\""
  }
}
```

Then run:
```bash
npm run dev
```

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running: `mysql -u root -p`
- Check `.env` credentials match your MySQL setup
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Port Already in Use
- Backend default: 3000
- Frontend default: 5173
- Change with environment variables or in config files

### API Calls Failing
- Ensure backend is running on http://localhost:3000
- Check browser console for CORS errors
- Verify environment variables for external APIs (AGRO_API_KEY, WEATHER_API_KEY)

### Missing Data/NDVI
- External APIs require valid keys
- AgroMonitoring and OpenWeatherMap APIs may take time to return data
- Check API response logs in backend console

## Production Deployment

### Backend
1. Install production dependencies: `npm install --production`
2. Set environment variables for production
3. Use a process manager (PM2, systemd, etc.)
4. Serve frontend from `backend/frontend/dist` (already configured)

### Frontend
1. Build: `npm run build`
2. Copy `dist/` folder to backend static directory
3. Deploy both as single Node.js application

## Next Steps
- Configure AGRO_API_KEY from [AgroMonitoring](https://agromonitoring.com)
- Configure WEATHER_API_KEY from [OpenWeatherMap](https://openweathermap.org)
- Add more crops to the crop_type options
- Implement user authentication
- Add notification system for alerts
