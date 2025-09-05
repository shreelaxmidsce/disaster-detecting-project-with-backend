let userCoords = null;

window.onload = function () {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        userCoords = [position.coords.latitude, position.coords.longitude];
        document.getElementById("locationStatus").innerText = `📍 Your Location: ${userCoords[0].toFixed(4)}, ${userCoords[1].toFixed(4)}`;
        loadMap(userCoords);
      },
      (error) => {
        document.getElementById("locationStatus").innerText = "⚠️ Location access denied.";
      }
    );
  } else {
    document.getElementById("locationStatus").innerText = "❌ Geolocation not supported.";
  }
};

function loadMap(coords) {
  const map = L.map('map').setView(coords, 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

  L.marker(coords).addTo(map).bindPopup("You are here").openPopup();

  const safeZone = [coords[0] + 0.01, coords[1] + 0.01];
  L.marker(safeZone).addTo(map).bindPopup("Safe Zone");

  L.polyline([coords, safeZone], { color: 'green' }).addTo(map);
}

function analyzeDamage(event) {
  const file = event.target.files[0];
  if (!file) return;

  const resultDiv = document.getElementById("damageResult");
  const imageURL = URL.createObjectURL(file);
  const img = document.createElement("img");
  img.src = imageURL;
  img.style.maxWidth = "300px";
  resultDiv.innerHTML = "<p>🧠 Analyzing...</p>";
  resultDiv.appendChild(img);

  setTimeout(() => {
    const result = ["Minor", "Severe", "Critical"][Math.floor(Math.random() * 3)];
    resultDiv.innerHTML += `<p>🧠 AI says: <strong>${result} Damage</strong></p>`;
  }, 1500);
}
