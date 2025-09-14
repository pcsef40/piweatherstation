// ===== SETTINGS =====
const apiKey = "ccb8d8d93f272716e2b4c2628ed6799d";
const city = "Timisoara";
const defaultBg = "wallpapers/default.jpg";

// ===== WEATHER BACKGROUNDS =====
const weatherMap = {
  clear: "wallpapers/sunny.jpg",
  clouds: "wallpapers/clouds.jpg",
  rain: "wallpapers/rain.jpg",
  snow: "wallpapers/snow.jpg",
  thunderstorm: "wallpapers/thunderstorm.jpg",
  mist: "wallpapers/mist.jpg",
  wind: "wallpapers/wind.jpg"
};

// ===== WEATHER ICONS =====
const iconMap = {
  clear: "icons/sunny.png",
  clouds: "icons/clouds.png",
  rain: "icons/rain.png",
  snow: "icons/snow.png",
  thunderstorm: "icons/thunderstorm.png",
  mist: "icons/mist.png",
  wind: "icons/wind.png"
};

// ===== SET BACKGROUND =====
function setBackground(url) {
  document.body.style.transition = "background-image 1s ease-in-out";
  document.body.style.backgroundImage = `url('${url}')`;
}

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}

// ===== CALENDAR =====
function updateCalendar() {
  const now = new Date();
  document.getElementById("calendar").textContent = now.toLocaleDateString();
}

// ===== FETCH WEATHER =====
async function fetchWeather() {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    const condition = data.weather[0].main.toLowerCase();
    
    // Set weather icon
    document.getElementById("weather-icon").src = iconMap[condition] || iconMap.clear;

    // Set text values
    document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("feels-like").textContent = `Feels like: ${Math.round(data.main.feels_like)}°C`;
    document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").textContent = `Wind: ${Math.round(data.wind.speed)} km/h`;
    document.getElementById("city").textContent = city;

    // Set background
    setBackground(weatherMap[condition] || defaultBg);

  } catch (e) {
    console.error("Weather fetch failed", e);
    setBackground(defaultBg);
  }
}

// ===== INITIALIZE =====
document.addEventListener("DOMContentLoaded", () => {
  setBackground(defaultBg);
  updateClock();
  updateCalendar();
  fetchWeather();
  setInterval(updateClock, 1000);
  setInterval(updateCalendar, 60000);
  setInterval(fetchWeather, 600000); // every 10 minutes
});
