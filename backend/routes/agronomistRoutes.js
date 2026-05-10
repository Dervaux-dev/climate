//create agronomist dashboard routes
const express = require('express');
const farmModel = require('../models/farmModel');
const satelliteServices = require('../services/satelliteServices');
const router = express.Router();

// Get all farms with health summaries for agronomist review
router.get('/', async (req, res) => {
    try {
        const farms = await farmModel.getAllFarms();
        
        const farmsWithHealth = await Promise.all(
            farms.map(async (farm) => {
                try {
                    const ndviHistory = await satelliteServices.getNDVIdata(farm.latitude, farm.longitude);
                    const health = satelliteServices.calculateHealthSummary(ndviHistory, farm.crop_type);
                    return { ...farm, health };
                } catch {
                    return { ...farm, health: { label: 'Error', color: 'gray' } };
                }
            })
        );

        res.json({ farms: farmsWithHealth });
    } catch (error) {
        console.error('Error fetching farms for agronomist:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get advisory for a specific farm
router.get('/:farm_id/advisory', async (req, res) => {
    try {
        const { farm_id } = req.params;
        const farm = await farmModel.getFarm(farm_id);

        if (!farm) {
            return res.status(404).json({ error: 'Farm not found' });
        }

        const ndviHistory = await satelliteServices.getNDVIdata(farm.latitude, farm.longitude);
        const health = satelliteServices.calculateHealthSummary(ndviHistory, farm.crop_type);

        let advisory = '';
        let recommendation = '';

        if (health.color === 'green') {
            advisory = `Farm "${farm.name}" is in excellent condition.`;
            recommendation = 'Continue current management practices. Monitor regularly for early disease detection.';
        } else if (health.color === 'yellow') {
            advisory = `Farm "${farm.name}" requires attention.`;
            recommendation = `Recommend ${farm.crop_type === 'maize' ? 'nitrogen fertilizer application' : 'potassium-rich fertilizer'}. Ensure adequate irrigation schedule.`;
        } else {
            advisory = `Farm "${farm.name}" is at critical risk.`;
            recommendation = 'Immediate intervention required. Consider pesticide application and increase irrigation frequency. Contact extension officer for site visit.';
        }

        res.json({
            farm,
            health,
            advisory,
            recommendation,
            ndvi_score: health.score,
            last_updated: new Date()
        });
    } catch (error) {
        console.error('Error generating advisory:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
