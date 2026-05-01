const express = require('express');
const path = require('path');
const app = express();

const PORT = 3000;

// Serve static HTML
app.use(express.static('public'));

// Root → send UI
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API routes (same as before)
app.get("/api", (req, res) => {
    const date = new Date();

    res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

app.get("/api/:date", (req, res) => {
    let dateString = req.params.date;
    let date;

    if (!isNaN(dateString)) {
        date = new Date(parseInt(dateString));
    } else {
        date = new Date(dateString);
    }

    if (date.toString() === "Invalid Date") {
        return res.json({ error: "Invalid Date" });
    }

    res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});