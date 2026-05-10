-- Farm Monitoring Database Schema

-- Create the farms table
CREATE TABLE IF NOT EXISTS farms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  owner_id VARCHAR(100) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  size VARCHAR(50),
  crop_type VARCHAR(50) DEFAULT 'generic',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_owner (owner_id),
  INDEX idx_crop_type (crop_type)
);

-- Create the alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farm_id INT NOT NULL,
  type VARCHAR(100),
  severity VARCHAR(20),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farm_id) REFERENCES farms(id) ON DELETE CASCADE,
  INDEX idx_farm_id (farm_id),
  INDEX idx_severity (severity)
);

-- Create the ndvi_history table
CREATE TABLE IF NOT EXISTS ndvi_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farm_id INT NOT NULL,
  ndvi_score DECIMAL(5, 3),
  recorded_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farm_id) REFERENCES farms(id) ON DELETE CASCADE,
  INDEX idx_farm_id (farm_id),
  INDEX idx_recorded_at (recorded_at)
);

-- Create the map_boundaries table
CREATE TABLE IF NOT EXISTS map_boundaries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farm_id INT NOT NULL,
  geojson LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farm_id) REFERENCES farms(id) ON DELETE CASCADE,
  UNIQUE KEY unique_farm (farm_id)
);
