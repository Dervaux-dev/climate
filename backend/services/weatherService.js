//create weather and alerts service
const axios = require('axios');

const getWeatherForecast = async (lat, lon) => {
    try {
        const apiKey = process.env.WEATHER_API_KEY;
        if (!apiKey) {
            console.warn('Weather API key not configured');
            return null;
        }

        const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('Error fetching weather forecast:', error.message);
        return null;
    }
};

const generateAlerts = async (farm, ndviHistory, weatherData) => {
    const alerts = [];

    if (!ndviHistory || ndviHistory.length === 0) {
        return alerts;
    }

    const latestNDVI = ndviHistory[ndviHistory.length - 1];
    const previousNDVI = ndviHistory.length > 1 ? ndviHistory[ndviHistory.length - 2] : null;

    // NDVI-based alerts
    if (latestNDVI.ndvi < 0.3) {
        alerts.push({
            type: 'Low NDVI',
            severity: 'critical',
            message: 'Crop health is critically low. Immediate attention required.',
            farm_id: farm.id
        });
    } else if (latestNDVI.ndvi < 0.45) {
        alerts.push({
            type: 'Declining Health',
            severity: 'warning',
            message: 'Crop health is declining. Monitor irrigation and nutrient levels.',
            farm_id: farm.id
        });
    }

    // NDVI trend detection
    if (previousNDVI && latestNDVI.ndvi < previousNDVI.ndvi - 0.05) {
        alerts.push({
            type: 'Rapid Decline',
            severity: 'warning',
            message: 'NDVI is declining rapidly. Check for pest, disease, or water stress.',
            farm_id: farm.id
        });
    }

    // Weather-based alerts
    if (weatherData && weatherData.list) {
        const forecast = weatherData.list[0];
        
        if (forecast.main.temp > 35) {
            alerts.push({
                type: 'High Temperature Alert',
                severity: 'warning',
                message: `High temperatures expected (${forecast.main.temp}°C). Increase irrigation frequency.`,
                farm_id: farm.id
            });
        }

        if (forecast.rain && forecast.rain['3h'] > 50) {
            alerts.push({
                type: 'Heavy Rain Expected',
                severity: 'warning',
                message: 'Heavy rain expected in the next 3 hours. Prepare drainage systems.',
                farm_id: farm.id
            });
        }
    }

    return alerts;
};

module.exports = {
    getWeatherForecast,
    generateAlerts
};
