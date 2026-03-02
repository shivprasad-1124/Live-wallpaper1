// -------- CLOCK --------
function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerText =
    now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();


// -------- TIME BASED BACKGROUND --------
function updateBackground() {
  const hour = new Date().getHours();
  const body = document.body;

  if (hour >= 5 && hour < 12) {
    body.style.background =
      "linear-gradient(to top, #ff9a9e, #fad0c4)";
  } else if (hour >= 12 && hour < 18) {
    body.style.background =
      "linear-gradient(to top, #89f7fe, #66a6ff)";
  } else if (hour >= 18 && hour < 21) {
    body.style.background =
      "linear-gradient(to top, #fbc2eb, #a6c1ee)";
  } else {
    body.style.background =
      "linear-gradient(to top, #141E30, #243B55)";
  }
}

updateBackground();


// -------- WEATHER API (Open-Meteo) --------

// Bangalore coordinates
const latitude = 12.9716;
const longitude = 77.5946;

fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
  .then(response => response.json())
  .then(data => {
    const weather = data.current_weather;

    document.getElementById("temp").innerText =
      weather.temperature + "°C";

    document.getElementById("weather").innerText =
      "Wind: " + weather.windspeed + " km/h";
  })
  .catch(error => {
    document.getElementById("weather").innerText =
      "Weather unavailable";
  });