const bcrypt = require('bcryptjs');

// In-memory user store for demo purposes
const users = [
	{ id: 1, username: 'admin', passwordHash: bcrypt.hashSync('password123', 10), role: 'admin' },
	{ id: 2, username: 'user', passwordHash: bcrypt.hashSync('password123', 10), role: 'user' }
];

function findUserByUsername(username) {
	return users.find(u => u.username === username);
}

module.exports = { users, findUserByUsername };
