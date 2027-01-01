const jwt = require('jsonwebtoken');
const User = require('../models/usermodel');

async function authenticate(req, res, next) {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Access denied' });
    }
    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
    try {
        req.user = await User.findOne({ id: decoded.id }).select('-password').lean();
        if (!req.user) {
            return res.status(401).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('User lookup failed:', error.message);
        return res.status(500).json({ message: 'Unable to load account' });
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

