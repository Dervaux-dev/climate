const axios = require('axios');

// Function to fetch NDVI (Crop Health) data from AgroMonitoring API
const getNDVIdata = async (lat, lon) => {
    try {
        const api_key = process.env.AGRO_API_KEY;
        if (!api_key) {
            throw new Error('Missing AGRO_API_KEY in environment variables');
        }

        const end = Math.floor(Date.now() / 1000);
        const start = end - 30 * 24 * 60 * 60;
        const url = `http://api.agromonitoring.com/agro/1.0/ndvi/history?lat=${lat}&lon=${lon}&start=${start}&end=${end}&appid=${api_key}`;

        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('Error fetching NDVI data:', error.response ? error.response.data : error.message);
        throw error;
    }
};

const calculateHealthSummary = (ndviHistory, crop_type = 'generic') => {
    if (!Array.isArray(ndviHistory) || ndviHistory.length === 0) {
        return {
            score: null,
            label: 'No data',
            color: 'gray',
            message: 'NDVI history is unavailable for this site.'
        };
    }

    const values = ndviHistory.map((point) => point.ndvi).filter((value) => typeof value === 'number');
    if (!values.length) {
        return {
            score: null,
            label: 'No data',
            color: 'gray',
            message: 'NDVI values are missing in the returned history.'
        };
    }

    const average = values.reduce((acc, value) => acc + value, 0) / values.length;
    const latest = values[values.length - 1];
    const score = Number(((average + latest) / 2).toFixed(3));

    // Adjust thresholds based on crop type
    const thresholds = {
        maize: { healthy: 0.6, moderate: 0.4 },
        beans: { healthy: 0.55, moderate: 0.35 },
        rice: { healthy: 0.65, moderate: 0.45 },
        generic: { healthy: 0.6, moderate: 0.3 }
    };

    const crop = thresholds[crop_type] || thresholds.generic;
    let label = 'Yellow';
    let color = 'yellow';
    let message = 'Crops require attention; monitor closely.';

    if (score >= crop.healthy) {
        label = 'Green';
        color = 'green';
        message = 'Crops are in optimal health; conditions look good.';
    } else if (score < crop.moderate) {
        label = 'Red';
        color = 'red';
        message = 'Crops are at risk; check irrigation and soil conditions urgently.';
    }

    return {
        score,
        label,
        color,
        message
    };
};

const getHealthLabel = () => {
    return 'Review NDVI';
};

module.exports = {
    getNDVIdata,
    calculateHealthSummary,
    getHealthLabel
};