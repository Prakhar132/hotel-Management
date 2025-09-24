module.exports = {
	port: process.env.PORT || 4000,
	env: process.env.NODE_ENV || 'development',
	jwt: {
		accessSecret: process.env.JWT_ACCESS_SECRET,
		refreshSecret: process.env.JWT_REFRESH_SECRET,
		accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
		refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
	},
	database: {
		type: process.env.DB_TYPE || 'sqlite',
		host: process.env.DB_HOST || 'localhost',
		port: parseInt(process.env.DB_PORT) || 3306,
		name: process.env.DB_NAME || 'hotel_management',
		user: process.env.DB_USER || 'root',
		password: process.env.DB_PASSWORD || '',
		path: process.env.DB_PATH || './hotel_management.db',
		ssl: process.env.DB_SSL === 'true',
		pool: {
			min: parseInt(process.env.DB_POOL_MIN) || 2,
			max: parseInt(process.env.DB_POOL_MAX) || 10,
			acquire: parseInt(process.env.DB_CONNECTION_TIMEOUT) || 30000,
			idle: 10000
		}
	}
};
