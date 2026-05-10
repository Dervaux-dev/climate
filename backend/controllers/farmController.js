const farmModel = require('../models/farmModel');
const satelliteServices = require('../services/satelliteServices');

class farmController {
    static async getAllFarms(req, res) {
        try {
            const farms = await farmModel.getAllFarms();
            const farmsWithHealth = farms.map((farm) => ({
                ...farm,
                healthStatus: satelliteServices.getHealthLabel(farm.latitude, farm.longitude)
            }));

            res.status(200).json({ farms: farmsWithHealth });
        } catch (error) {
            console.error('Error listing farms:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    static async getFarm(req, res) {
        try {
            const { id } = req.params;
            const farm = await farmModel.getFarm(id);

            if (!farm) {
                return res.status(404).json({ error: 'Farm not found' });
            }

            const ndviHistory = await satelliteServices.getNDVIdata(farm.latitude, farm.longitude);
            const health = satelliteServices.calculateHealthSummary(ndviHistory);

            res.status(200).json({ farm, ndviHistory, health });
        } catch (error) {
            console.error('Error getting farm:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    static async createFarm(req, res) {
        try {
            const { farm_name, longitude, latitude, size, owner_id, crop_type } = req.body;

            if (!farm_name || !longitude || !latitude || !size || !owner_id || !crop_type) {
                return res.status(400).json({ error: 'Missing required farm fields (include crop_type)' });
            }

            const farm = await farmModel.createFarm(farm_name, longitude, latitude, size, owner_id, crop_type);
            const ndviHistory = await satelliteServices.getNDVIdata(latitude, longitude);
            const health = satelliteServices.calculateHealthSummary(ndviHistory, crop_type);

            res.status(201).json({ farm, ndviHistory, health });
        } catch (error) {
            console.error('Error creating farm:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
}

module.exports = farmController;