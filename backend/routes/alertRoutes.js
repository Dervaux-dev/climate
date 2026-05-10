//create alerts routes and model
const express = require('express');
const farmModel = require('../models/farmModel');
const satelliteServices = require('../services/satelliteServices');
const weatherService = require('../services/weatherService');
const router = express.Router();

// Store alerts in memory (for demo; use database in production)
const alerts = [];

// Get alerts for a farm
router.get('/:farm_id', async (req, res) => {
    try {
        const { farm_id } = req.params;
        const farmAlerts = alerts.filter(a => a.farm_id === parseInt(farm_id));
        res.json({ alerts: farmAlerts });
    } catch (error) {
        console.error('Error fetching alerts:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Generate alerts for a farm (called after NDVI fetch)
router.post('/:farm_id/generate', async (req, res) => {
    try {
        const { farm_id } = req.params;
        const farm = await farmModel.getFarm(farm_id);

        if (!farm) {
            return res.status(404).json({ error: 'Farm not found' });
        }

        const ndviHistory = await satelliteServices.getNDVIdata(farm.latitude, farm.longitude);
        const weatherData = await weatherService.getWeatherForecast(farm.latitude, farm.longitude);
        
        const newAlerts = await weatherService.generateAlerts(farm, ndviHistory, weatherData);
        
        // Clear old alerts for this farm and add new ones
        const index = alerts.findIndex(a => a.farm_id === parseInt(farm_id));
        if (index >= 0) {
            alerts.splice(index, alerts.filter(a => a.farm_id === parseInt(farm_id)).length);
        }
        
        alerts.push(...newAlerts);

        res.json({ alerts: newAlerts });
    } catch (error) {
        console.error('Error generating alerts:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
