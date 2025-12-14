const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// TEMP in-memory storage
let reports = [];

// Receive reports from mobile app
app.post("/reports", (req, res) => {
    const report = req.body;

    const exists = reports.find(r => r.id === report.id);
    if (!exists) {
        reports.push(report);
    }

    res.json({ success: true });
});

// Send reports to dashboard
app.get("/reports", (req, res) => {
    res.json(reports);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Backend running on port " + PORT);
});
