require('dotenv').config();
const express = require('express');
const path = require("path");
const fs = require("fs");
const cors = require('cors');
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing');

// Create missing data files
const usersPath = path.join(__dirname, "users.json");
const progressPath = path.join(__dirname, "progress.json");

if (!fs.existsSync(usersPath)) {
    fs.writeFileSync(usersPath, "[]");
}

if (!fs.existsSync(progressPath)) {
    fs.writeFileSync(progressPath, "{}");
}

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/admin', adminRoutes);

app.use(express.static(path.join(__dirname, "../frontend")));
app.use("/assets", express.static(path.join(__dirname, "../assets")));

// app.listen(3000, () => console.log('Server running on port 3000'));
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});