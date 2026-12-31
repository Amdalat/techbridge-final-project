const jwt = require('jsonwebtoken');
const { readUsers } = require('../utils/users');

function authenticate(req, res, next) {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Access denied' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
        req.user = readUsers().find(user => user.id === decoded.id);
        if (!req.user) {
            return res.status(401).json({ message: 'User not found' });
        }
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
    next();
}

function verifyAdmin(req, res, next) {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }
    next();
}

module.exports = { authenticate, verifyAdmin };
