require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// CONFIG
const PORT = process.env.PORT || 3000;

// Fake GPS (later replace with ESP32 data)
const gpsPath = [
  { lat: 23.214185, lng: 77.476421, speed: 35 },
  { lat: 23.214174, lng: 77.476418, speed: 38 },
  { lat: 23.214076, lng: 77.476408, speed: 42 },
  { lat: 23.213977, lng: 77.476323, speed: 48 },
  { lat: 23.213964, lng: 77.476357, speed: 45 }
];

let index = 0;

// ✅ HEALTH CHECK (optional but professional)
app.get("/", (req, res) => {
  res.json({ status: "Backend running ✅" });
});

// 🚍 GPS DATA API
app.get("/gps", (req, res) => {
  const point = gpsPath[index];

  // move to next point (loop enabled)
  index++;
  if (index >= gpsPath.length) {
    index = 0;
  }

  res.json({
    lat: point.lat,
    lng: point.lng,
    speed: point.speed,
    timestamp: new Date().toISOString()
  });
});

// 🚨 PANIC BUTTON API
app.post("/panic", (req, res) => {
  console.log("🚨 PANIC ALERT RECEIVED");
  console.log("➡ Send SMS / Call Driver / Notify Admin");

  res.json({
    status: "PANIC SENT",
    time: new Date().toISOString()
  });
});

// SERVER START
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
