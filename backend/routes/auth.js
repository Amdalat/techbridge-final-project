const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');
const { readUsers, saveUsers } = require('../utils/users');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

router.post('/register', async (req, res) => {
    const { name, email, password, track } = req.body || {};
    if (typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(400).json({ message: 'Provide name, email and a password of at least 8 characters and at most 72 bytes' });
    }
    if (!['web dev', 'data analysis'].includes(track)) {
        return res.status(400).json({ message: 'Invalid internship track' });
    }
    try {
        const normalizedEmail = email.trim().toLowerCase();
        const hashedPassword = await bcrypt.hash(password, 10);
        const users = readUsers();
        if (users.some(user => user.email === normalizedEmail)) {
            return res.status(409).json({ message: 'Email already registered' });
        }
        users.push({ id: randomUUID(), name: name.trim(), email: normalizedEmail,
            password: hashedPassword, track, role: 'intern' });
        saveUsers(users);
        res.status(201).json({ message: 'Account created successfully' });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: 'Unable to create account' });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    try {
        const user = readUsers().find(user => user.email === email.trim().toLowerCase());
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        const { id, name, email: userEmail, track, role } = user;
        res.json({ token, user: { id, name, email: userEmail, track, role } });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: 'Unable to sign in' });
    }
});

router.get('/me', authenticate, (req, res) => {
    const { id, name, email, track, role } = req.user;
    res.json({ id, name, email, track, role });
});

module.exports = router;
