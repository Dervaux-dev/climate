import Dexie from 'dexie';

export const db = new Dexie('FarmMonitoringDB');

db.version(1).stores({
  farms: '++id, owner_id',
  ndviCache: '++id, farm_id',
  alerts: '++id, farm_id, created_at',
  maps: '++id, farm_id'
});

export const offlineStorage = {
  // Farms
  async saveFarm(farm) {
    return db.farms.put(farm);
  },

  async getFarm(id) {
    return db.farms.get(id);
  },

  async getAllFarms() {
    return db.farms.toArray();
  },

  async deleteFarm(id) {
    return db.farms.delete(id);
  },

  // NDVI Cache
  async cacheNDVI(farm_id, ndviData) {
    return db.ndviCache.put({
      farm_id,
      data: ndviData,
      cached_at: new Date()
    });
  },

  async getCachedNDVI(farm_id) {
    return db.ndviCache.where('farm_id').equals(farm_id).last();
  },

  // Alerts
  async saveAlert(alert) {
    return db.alerts.put({
      ...alert,
      created_at: new Date()
    });
  },

  async getAlerts(farm_id) {
    return db.alerts.where('farm_id').equals(farm_id).toArray();
  },

  async deleteAlert(id) {
    return db.alerts.delete(id);
  },

  // Map boundaries
  async saveMapBoundary(farm_id, geojson) {
    return db.maps.put({
      farm_id,
      geojson,
      saved_at: new Date()
    });
  },

  async getMapBoundary(farm_id) {
    return db.maps.where('farm_id').equals(farm_id).last();
  }
};
