require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

// Initialize database
require('./src/config/database');

const authRoutes = require('./src/routes/auth');
const hotelRoutes = require('./src/routes/hotel');

const app = express();

app.use(cors());
app.use(express.json());

const limiter = rateLimit({ windowMs: 60 * 1000, max: 100 });
app.use(limiter);

app.get('/', (req, res) => {
	res.json({ status: 'ok', message: 'Hotel Management API', version: '1.0.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api', hotelRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
	console.log(`Visit http://localhost:${PORT} for API status`);
});
