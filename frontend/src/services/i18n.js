import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      title: 'Farm Monitoring',
      addFarm: 'Add Farm',
      farms: 'Farms',
      farmInfo: 'Farm Info',
      owner: 'Owner',
      size: 'Size',
      cropType: 'Crop Type',
      location: 'Location',
      latitude: 'Latitude',
      longitude: 'Longitude',
      drawBoundary: 'Draw Farm Boundary on Map',
      selectCrop: 'Select Crop Type',
      maize: 'Maize',
      beans: 'Beans',
      rice: 'Rice',
      health: 'Health Status',
      healthy: 'Healthy',
      caution: 'Requires Attention',
      critical: 'Critical',
      ndviHistory: 'NDVI History',
      alerts: 'Climate Alerts',
      viewDetails: 'View Details',
      createFarm: 'Create Farm',
      offline: 'Offline Mode',
      lastSync: 'Last Sync',
      syncNow: 'Sync Now'
    }
  },
  rw: {
    translation: {
      title: 'Kurikirana Ibihanga',
      addFarm: 'Ongereza Ikirehe',
      farms: 'Ibihanga',
      farmInfo: 'Amakuru ya Ikirehe',
      owner: 'Umukampi',
      size: 'Ingano',
      cropType: 'Ubwaji Bukunze',
      location: 'Ahantu',
      latitude: 'Latitude',
      longitude: 'Longitude',
      drawBoundary: 'Tegura Inzira z\'Ikirehe ku Ikarita',
      selectCrop: 'Hitamo Ubwaji Bukunze',
      maize: 'Mahindi',
      beans: 'Ibishyimbo',
      rice: 'Inzira',
      health: 'Uko Ikirehe Kigenda',
      healthy: 'Kibyishimo',
      caution: 'Gusuzuma',
      critical: 'Igipimbi',
      ndviHistory: 'Uko Ikirehe Kyacyo',
      alerts: 'Opoteza z\'Umuhuza',
      viewDetails: 'Reba Itandukaniro',
      createFarm: 'Fungura Ikirehe',
      offline: 'Ubwiyunge',
      lastSync: 'Kurunganiza Rikurangira',
      syncNow: 'Kurunganiza Nohereze'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
