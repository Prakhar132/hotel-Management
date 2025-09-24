const bcrypt = require('bcryptjs');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../config/jwt');
const { findUserByUsername } = require('../utils/users');

async function login(req, res) {
	const { username, password } = req.body;
	if (!username || !password) {
		return res.status(400).json({ error: 'username and password are required' });
	}

	const user = findUserByUsername(username);
	if (!user) {
		return res.status(401).json({ error: 'invalid credentials' });
	}

	const ok = await bcrypt.compare(password, user.passwordHash);
	if (!ok) {
		return res.status(401).json({ error: 'invalid credentials' });
	}

	const accessToken = signAccessToken({ sub: user.id, username: user.username, role: user.role });
	const refreshToken = signRefreshToken({ sub: user.id });
	return res.json({ accessToken, refreshToken });
}

async function refresh(req, res) {
	const { refreshToken } = req.body;
	if (!refreshToken) {
		return res.status(400).json({ error: 'refreshToken is required' });
	}
	try {
		const payload = verifyRefreshToken(refreshToken);
		const newAccessToken = signAccessToken({ sub: payload.sub });
		return res.json({ accessToken: newAccessToken });
	} catch (err) {
		return res.status(401).json({ error: 'invalid refresh token' });
	}
}

module.exports = { login, refresh };
