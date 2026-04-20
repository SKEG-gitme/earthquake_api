const express = require('express');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const PORT = 8080;
const SECRET_KEY = "secret";
let earthquakeData = [];

async function initializeData() {
    try {
        const response = await axios.get('https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=1000');
        earthquakeData = response.data.features.map(feat => ({
            mag: feat.properties.mag,
            place: feat.properties.place,
            time: new Date(feat.properties.time).toLocaleString()
        }));
        console.log(" 1000 Earthquakes Loaded!");
    } catch (e) { console.log("Data error"); }
}
initializeData();

app.post('/api/login', (req, res) => {
    const token = jwt.sign({ user: 'admin' }, SECRET_KEY);
    res.json({ token });
});

app.get('/api/topics', (req, res) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).send("No Token");
    res.json({ count: earthquakeData.length, earthquakes: earthquakeData.slice(0, 5) });
});

app.listen(PORT, '0.0.0.0', () => console.log("🚀 Server on 8080"));
