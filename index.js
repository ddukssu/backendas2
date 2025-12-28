const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

const MY_KEY = "dbf5c3ac314e6356bb3ce7c3b6274cfc";

app.get("/weather", async (req, res) => {
    try {
        const city = req.query.city;
        if (!city) return res.status(400).json({ error: "Enter city name" });

        const w = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${MY_KEY}&units=metric`,
        );

        const weather = w.data;
        res.json({
            temperature: Math.round(weather.main.temp),
            feels_like: Math.round(weather.main.feels_like),
            description: weather.weather[0].description,
            wind_speed: weather.wind.speed,
            country: weather.sys ? weather.sys.country : "??",
            city_name: weather.name,
            rain_3h: weather.rain ? (weather.rain["3h"] || 0) : 0
        });
    } catch (e) {
        res.status(404).json({ error: "City not found" });
    }
});

app.get('/fact', async (req, res) => {
    try {
        const f = await axios.get("https://uselessfacts.jsph.pl/random.json?language=en");
        res.json({ fact: f.data.text });
    } catch {
        res.json({ fact: "The world is full of mysteries..." });
    }
});

app.listen(3000, () => console.log('Server: http://localhost:3000'));