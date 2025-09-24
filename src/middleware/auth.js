const { verifyAccessToken } = require('../config/jwt');

function authenticate(req, res, next) {
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1];
	if (!token) return res.status(401).json({ error: 'missing token' });
	try {
		const payload = verifyAccessToken(token);
		req.user = payload;
		next();
	} catch (err) {
		return res.status(401).json({ error: 'invalid or expired token' });
	}
}

module.exports = { authenticate };
