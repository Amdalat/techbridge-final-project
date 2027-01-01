require('dotenv').config({ 
    path: require('path').join(__dirname, '.env') 
});
const express = require('express');
const path = require("path");
const { connectDB, seedTasks, seedContent, seedAdmin } = require("./config/db");
const cors = require('cors');
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing');

const authRoutes = require('./routes/authroutes');
const taskRoutes = require('./routes/taskroutes');
const adminRoutes = require('./routes/adminroutes');
const contentRoutes = require('./routes/contentroutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/content', contentRoutes);

app.use(express.static(path.join(__dirname, "../frontend")));
app.use("/assets", express.static(path.join(__dirname, "../assets")));

async function startServer() {
    await connectDB();
    await seedTasks();
    await seedContent();
    await seedAdmin();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
}

app.use((error, req, res, next) => {
    console.error("API error:", error.message);
    if (res.headersSent) return next(error);
    res.status(500).json({ message: "Unable to process request" });
});

startServer().catch(error => {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
});
