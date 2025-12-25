// MAP INIT
const map = L.map("map").setView([23.214185, 77.476421], 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

// BUS ICON
const busIcon = L.icon({
  iconUrl: "./location.png",
  iconSize: [40, 40]
});

let marker = L.marker([23.214185, 77.476421], {
  icon: busIcon
}).addTo(map);

// GEO-FENCE
const SCHOOL = [23.21395, 77.47635];
const RADIUS = 4000;

const fence = L.circle(SCHOOL, {
  radius: RADIUS,
  color: "#22d3ee",
  fillOpacity: 0.15
}).addTo(map);

function insideFence(lat, lng) {
  return map.distance([lat, lng], SCHOOL) <= RADIUS;
}

// 🔗 BACKEND CONNECTED UPDATE FUNCTION
async function updateBus() {
  try {
    const response = await fetch("http://localhost:3000/gps");
    const data = await response.json();

    // Move marker
    marker.setLatLng([data.lat, data.lng]);
    map.panTo([data.lat, data.lng]);

    // Update speed
    document.getElementById("speed").innerText = data.speed;

    // Geo-fence check
    const inside = insideFence(data.lat, data.lng);
    document.getElementById("zone").innerText =
      inside ? "INSIDE ZONE" : "OUTSIDE ZONE";

    fence.setStyle({ color: inside ? "green" : "red" });

  } catch (error) {
    console.error("❌ Backend not reachable", error);
  }
}

// Run every 2 seconds
setInterval(updateBus, 2000);
updateBus();

// 🚨 PANIC BUTTON (BACKEND CONNECTED)
async function panicAlert() {
  await fetch("http://localhost:3000/panic", {
    method: "POST"
  });

  alert("🚨 Panic alert sent to server!");
}
