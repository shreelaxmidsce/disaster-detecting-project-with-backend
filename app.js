function triggerEmergency(type) {
  let message = ""; // 👈 define message

  if (type === "fire") {
    console.log("🔥 Fire detected!");
    //playSound("assets/firealert.mp3");
    alert("Evacuate the building immediately. For fire services, dial 101 or 112.");
    message = "🚨 Fire alert triggered!";
  } else if (type === "flood") {
    console.log("🌊 Flood detected!");
    alert("Help is on the way! Move to higher ground immediately. For help, contact the Disaster Management Helpline: 1078 or NDRF: 9711077372.");

    //playSound("assets/floodalert.mp3");
    message = "🚨 Flood alert triggered!";
  } else if (type === "earthquake") {
    console.log("🌍 Earthquake detected!");
     alert("Help is on the way! Take cover under sturdy furniture. Avoid elevators. For rescue, call 112 (National Emergency) or 1078 (Disaster Response).");

    //playSound("assets/earthquick.mp3");
    message = "🌍 Earthquake alert triggered!";
  } else if (type === "terrorist") {
    console.log("💣 Terrorist attack detected!");
    alert("dont worry we are on the way , for immidieate help call 112");
    //playSound("assets/terroristalert.mp3");
    message = "💣 Terrorist alert triggered!";
  } else if (type === "help") {
    console.log("🚨 Help requested!");
    alert("Help is on the way!Stay indoors and stay low. Report any suspicious persons to 100 (Police Emergency) or 112 immediately");
    message = "🆘 Help requested!";
  }

  // ✅ Only call logHistory if a message is set
  if (message !== "") {
    logHistory(message);
  }
}
function logHistory(message) {
  const log = document.getElementById("historyLog");
  const item = document.createElement("li");
  item.textContent = message;
  log.appendChild(item);
}


