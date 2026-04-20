const express = require('express');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

const PORT = 8080;
const SECRET_KEY = "super_secret_key";
let earthquakeData = [];

// --- 1. DATA INITIALIZATION (1k+ rows) ---
async function initializeData() {
    try {
        const response = await axios.get('https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=1100');
        earthquakeData = response.data.features.map(feat => ({
            id: feat.id,
            mag: feat.properties.mag,
            place: feat.properties.place,
            time: new Date(feat.properties.time).toLocaleString()
        }));
        console.log(` ${earthquakeData.length} records loaded.`);
    } catch (e) { console.log("Init error"); }
}
initializeData();

// --- 2. AUTH MIDDLEWARE ---
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid Token" });
        req.user = user;
        next();
    });
};

// --- 3. ROUTES ---

// Public: GET with Pagination (Max 20 per page)
app.get('/api/topics', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = 20; 
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    res.json({
        page,
        total_pages: Math.ceil(earthquakeData.length / limit),
        data: earthquakeData.slice(startIndex, endIndex)
    });
});

// Admin: Login to get Token
app.post('/api/login', (req, res) => {
    const token = jwt.sign({ user: 'admin' }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
});

// Admin: POST (Create)
app.post('/api/topics', authenticateToken, (req, res) => {
    const newEntry = { id: Date.now().toString(), ...req.body };
    earthquakeData.unshift(newEntry);
    res.status(201).json(newEntry);
});

// Admin: PUT (Update)
app.put('/api/topics/:id', authenticateToken, (req, res) => {
    const index = earthquakeData.findIndex(e => e.id === req.params.id);
    if (index === -1) return res.status(404).send("Not found");
    earthquakeData[index] = { ...earthquakeData[index], ...req.body };
    res.json(earthquakeData[index]);
});

// Admin: DELETE (Destroy)
app.delete('/api/topics/:id', authenticateToken, (req, res) => {
    earthquakeData = earthquakeData.filter(e => e.id !== req.params.id);
    res.status(204).send();
});

app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Final API running on 8080`));
