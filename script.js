// script.js

// Load from localStorage on page load
window.onload = () => {
  loadChatHistory();
  loadAlertHistory();
  loadDamageGallery();
};

function triggerEmergency(type) {
  let message = '';

  switch (type) {
    case 'fire':
      message = '🔥 Fire detected! Stay calm and evacuate immediately.';
      break;
    case 'flood':
      message = '🌊 Flood alert! Move to higher ground.';
      break;
    case 'earthquake':
      message = '🌍 Earthquake alert! Drop, cover, and hold on.';
      break;
    case 'terrorist':
      message = '💣 Terrorist attack! Stay indoors and remain silent.';
      break;
    case 'help':
      message = '🚨 Help request sent!';
      break;
    default:
      message = 'Unknown emergency type.';
  }

  showCustomAlert(message);
  logToHistory(message);
}

function markSafe() {
  const message = '✅ Marked as safe.';
  showCustomAlert(message);
  logToHistory(message);
}

function reportDamage() {
  document.getElementById("damageFileInput").click();
}

function handleDamageImage(event) {
  const file = event.target.files[0];
  if (file) {
    const fileName = file.name;

    const previewArea = document.getElementById("damagePreviewArea");
    previewArea.innerHTML = `<strong>📸 Damage image uploaded:</strong> ${fileName}`;

    // Log to Alert History
    const log = document.getElementById("historyLog");
    const li = document.createElement("li");
    li.innerText = `📷 Damage image reported: ${fileName} at ${new Date().toLocaleTimeString()}`;
    log.appendChild(li);
  }
}


function logToHistory(message) {
  const log = document.getElementById('historyLog');
  const entry = document.createElement('li');
  entry.textContent = message;
  log.appendChild(entry);

  const storedLogs = JSON.parse(localStorage.getItem('alertHistory')) || [];
  storedLogs.push(message);
  localStorage.setItem('alertHistory', JSON.stringify(storedLogs));
}

function askBot() {
  const input = document.getElementById('chatInput').value.toLowerCase().trim();
  if (!input) return;

  const chatArea = document.getElementById('chatArea');

  const userBubble = createBubble("🧑 You", input);
  chatArea.appendChild(userBubble);

  const responses = {
    "fire safety": "Keep calm, evacuate immediately and call emergency services.",
    "flood safety": "Move to higher ground and avoid walking through water.",
    "earthquake safety": "Drop, cover and hold on until the shaking stops.",
    "terrorist attack": "Stay hidden, stay quiet, and call for help only when safe.",
    "help": "Emergency services will be contacted. Stay put and stay safe."
  };

  const response = responses[input] || "I’m sorry, I don’t understand that.";
  const botBubble = createBubble("🤖 Bot", response);
  chatArea.appendChild(botBubble);

  chatArea.scrollTop = chatArea.scrollHeight;

  // Save to chat history
  const chatLog = JSON.parse(localStorage.getItem('chatHistory')) || [];
  chatLog.push({ sender: "You", message: input, time: new Date().toLocaleTimeString() });
  chatLog.push({ sender: "Bot", message: response, time: new Date().toLocaleTimeString() });
  localStorage.setItem('chatHistory', JSON.stringify(chatLog));

  document.getElementById('chatInput').value = '';
}

function createBubble(sender, message) {
  const bubble = document.createElement("div");
  bubble.innerHTML = `<strong>${sender}</strong> (${new Date().toLocaleTimeString()}):<br>${message}`;
  bubble.style.background = "#f0f0f0";
  bubble.style.borderRadius = "10px";
  bubble.style.padding = "8px";
  bubble.style.marginBottom = "8px";
  return bubble;
}

function loadChatHistory() {
  const chatLog = JSON.parse(localStorage.getItem('chatHistory')) || [];
  const chatArea = document.getElementById('chatArea');
  chatArea.innerHTML = '';

  chatLog.forEach(entry => {
    const bubble = createBubble(entry.sender === "You" ? "🧑 You" : "🤖 Bot", entry.message);
    chatArea.appendChild(bubble);
  });
}

function loadAlertHistory() {
  const logs = JSON.parse(localStorage.getItem('alertHistory')) || [];
  const logArea = document.getElementById('historyLog');
  logArea.innerHTML = '';
  logs.forEach(entry => {
    const li = document.createElement('li');
    li.textContent = entry;
    logArea.appendChild(li);
  });
}

function loadDamageGallery() {
  const images = JSON.parse(localStorage.getItem('damageImages')) || [];
  const previewArea = document.getElementById("damagePreviewArea");
  previewArea.innerHTML = '';

  images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Reported Damage";
    img.style.maxWidth = "200px";
    img.style.margin = "5px";
    previewArea.appendChild(img);
  });
}
function resetAllData() {
  if (confirm("Are you sure you want to reset all data? This action cannot be undone.")) {
    localStorage.removeItem('chatHistory');
    localStorage.removeItem('alertHistory');
    localStorage.removeItem('damageImages');

    // Clear UI
    document.getElementById('chatArea').innerHTML = '';
    document.getElementById('historyLog').innerHTML = '';
    document.getElementById('damagePreviewArea').innerHTML = '';

    alert("✅ All data has been reset.");
  }
}
function showCustomAlert(message) {
  document.getElementById('customAlertMessage').textContent = message;
  document.getElementById('customAlert').style.display = 'block';
}

function closeCustomAlert() {
  document.getElementById('customAlert').style.display = 'none';
}

///////////////////////////////////////////////////////////////////////////
