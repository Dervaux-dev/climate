const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();

app.use(cors());
app.use(express.json());

//get frontend build files
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));




const farmRoutes = require('./routes/farmRoutes');
const alertRoutes = require('./routes/alertRoutes');
const agronomistRoutes = require('./routes/agronomistRoutes');

app.use('/api/farms', farmRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/agronomist', agronomistRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'farm-monitoring-api' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
