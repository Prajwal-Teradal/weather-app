// API Configuration
const API_BASE_URL = "http://localhost:8080";

// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const daysInput = document.getElementById("daysInput");
const forecastGrid = document.getElementById("forecastGrid");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const refreshBtn = document.getElementById("refreshBtn");

// Event Listeners
searchBtn.addEventListener("click", fetchWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") fetchWeather();
});
refreshBtn.addEventListener("click", fetchWeather);

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Show initial message
  showInitialMessage();
});

// Fetch Weather Data
async function fetchWeather() {
  const city = cityInput.value.trim();
  const days = parseInt(daysInput.value) || 12;

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  if (days < 1 || days > 14) {
    showError("Days must be between 1 and 14");
    return;
  }

  showLoader(true);
  hideError();

  try {
    const response = await fetch(
      `${API_BASE_URL}/weather/forecast?city=${city}&days=${days}`,
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(`Error fetching weather data: ${error.message}`);
    console.error("Error:", error);
  } finally {
    showLoader(false);
  }
}

// Display Current Weather
function displayWeather(data) {
  const { weatherResponse, dayTemp } = data;

  if (!weatherResponse) {
    showError("Invalid response format");
    return;
  }

  // Show results title
  document.getElementById("resultsTitle").style.display = "block";
  document.getElementById("resultCity").textContent =
    `${weatherResponse.city}, ${weatherResponse.region}`;

  // Update current weather
  document.getElementById("temperature").textContent = `${
    weatherResponse.temperature || "--"
  }°`;
  document.getElementById("condition").textContent =
    weatherResponse.condition || "--";

  document.getElementById("locationValue").textContent =
    `${weatherResponse.city}, ${weatherResponse.country}` || "--";
  document.getElementById("conditionValue").textContent =
    weatherResponse.condition || "--";
  document.getElementById("regionValue").textContent =
    weatherResponse.region || "--";

  // Add current day/time
  const now = new Date();
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  document.getElementById("dayTime").textContent = `${dayName} ${time}`;

  // Update weather icon
  const weatherIcon = document.getElementById("weatherIcon");
  weatherIcon.innerHTML = getWeatherSVG(weatherResponse.condition, "large");

  // Update forecast title with number of days
  const numDays = dayTemp ? dayTemp.length : 0;
  document.getElementById("forecastTitle").textContent =
    `${numDays}-Day Forecast`;

  // Display forecast
  if (dayTemp && Array.isArray(dayTemp)) {
    displayForecast(dayTemp);
  }
}

// Display Forecast Cards
function displayForecast(dayTemp) {
  forecastGrid.innerHTML = "";

  dayTemp.forEach((day) => {
    const card = document.createElement("div");
    card.className = "forecast-card";

    const date = new Date(day.date);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

    card.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <div class="forecast-icon">
                ${getWeatherSVG("sunny", "small")}
            </div>
            <div class="forecast-temps">
                <div class="forecast-temps-row">
                    <span class="forecast-max">${day.maxTemp}°</span>
                    <span class="forecast-min">${day.minTemp}°</span>
                </div>
            </div>
        `;
    forecastGrid.appendChild(card);
  });
}

// Weather SVG Icons
function getWeatherSVG(condition, size = "small") {
  const width = size === "large" ? 150 : 60;
  const height = size === "large" ? 150 : 60;
  const condition_lower = condition.toLowerCase();

  let svg = "";

  if (condition_lower.includes("sunny") || condition_lower.includes("clear")) {
    // Sunny - Bright yellow sun
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon sunny">
        <defs>
          <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:#FFE62E;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#FDB813;stop-opacity:1" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="55" fill="url(#sunGradient)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.2))"/>
        <!-- Sun rays -->
        <g stroke="#FDB813" stroke-width="8" stroke-linecap="round" opacity="0.8">
          <line x1="100" y1="20" x2="100" y2="0"/>
          <line x1="100" y1="200" x2="100" y2="180"/>
          <line x1="20" y1="100" x2="0" y2="100"/>
          <line x1="200" y1="100" x2="180" y2="100"/>
          <line x1="35" y1="35" x2="20" y2="20"/>
          <line x1="180" y1="180" x2="165" y2="165"/>
          <line x1="165" y1="35" x2="180" y2="20"/>
          <line x1="20" y1="180" x2="35" y2="165"/>
        </g>
      </svg>
    `;
  } else if (
    condition_lower.includes("cloud") ||
    condition_lower.includes("overcast")
  ) {
    // Cloudy - Gray clouds
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon cloudy">
        <defs>
          <filter id="cloudShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.25"/>
          </filter>
        </defs>
        <path d="M 60 120 Q 50 80 90 70 Q 110 50 140 65 Q 160 60 170 80 Q 180 90 175 110 Q 180 130 160 140 L 70 140 Q 50 140 45 125 Z" 
              fill="#C4CED4" filter="url(#cloudShadow)"/>
        <path d="M 75 140 Q 60 140 55 130 Q 40 120 45 100 Q 50 70 85 60 Q 95 45 115 55 Q 130 50 145 65 Q 165 75 160 100 Q 175 110 170 130 L 75 140 Z" 
              fill="#D4D9DE" opacity="0.9"/>
      </svg>
    `;
  } else if (
    condition_lower.includes("rain") ||
    condition_lower.includes("drizzle")
  ) {
    // Rainy - Cloud with rain drops
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon rainy">
        <defs>
          <filter id="rainShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.25"/>
          </filter>
        </defs>
        <path d="M 60 100 Q 50 65 85 55 Q 100 40 120 50 Q 140 45 155 60 Q 175 70 170 95 Q 180 110 160 120 L 70 120 Q 50 120 45 105 Z" 
              fill="#7A8D99" filter="url(#rainShadow)"/>
        <path d="M 75 120 Q 60 120 55 110 Q 40 100 45 80 Q 50 55 80 45 Q 90 35 110 45 Q 125 40 140 55 Q 160 65 155 90 Q 170 100 165 115 L 75 120 Z" 
              fill="#8A9DAA" opacity="0.9"/>
        <!-- Rain drops -->
        <g fill="#4A9EFF" filter="url(#rainShadow)">
          <circle cx="70" cy="140" r="4"/>
          <circle cx="100" cy="150" r="4"/>
          <circle cx="130" cy="140" r="4"/>
          <circle cx="85" cy="165" r="3.5"/>
          <circle cx="115" cy="165" r="3.5"/>
        </g>
      </svg>
    `;
  } else if (condition_lower.includes("snow")) {
    // Snow - Cloud with snowflakes
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon snow">
        <defs>
          <filter id="snowShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.25"/>
          </filter>
        </defs>
        <path d="M 60 100 Q 50 65 85 55 Q 100 40 120 50 Q 140 45 155 60 Q 175 70 170 95 Q 180 110 160 120 L 70 120 Q 50 120 45 105 Z" 
              fill="#D4E4F7" filter="url(#snowShadow)"/>
        <path d="M 75 120 Q 60 120 55 110 Q 40 100 45 80 Q 50 55 80 45 Q 90 35 110 45 Q 125 40 140 55 Q 160 65 155 90 Q 170 100 165 115 L 75 120 Z" 
              fill="#E0ECFF" opacity="0.9"/>
        <!-- Snowflakes -->
        <text x="65" y="155" font-size="22" fill="#B0D4F1" text-anchor="middle" filter="url(#snowShadow)">❄</text>
        <text x="100" y="165" font-size="22" fill="#B0D4F1" text-anchor="middle" filter="url(#snowShadow)">❄</text>
        <text x="135" y="155" font-size="22" fill="#B0D4F1" text-anchor="middle" filter="url(#snowShadow)">❄</text>
      </svg>
    `;
  } else if (
    condition_lower.includes("thunder") ||
    condition_lower.includes("storm")
  ) {
    // Thunderstorm - Dark cloud with lightning
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon storm">
        <defs>
          <filter id="stormShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.3"/>
          </filter>
        </defs>
        <path d="M 55 105 Q 45 70 80 60 Q 95 45 115 55 Q 135 50 150 65 Q 170 75 165 100 Q 175 115 155 125 L 65 125 Q 45 125 40 110 Z" 
              fill="#4A5A6C" filter="url(#stormShadow)"/>
        <path d="M 70 125 Q 55 125 50 115 Q 35 105 40 85 Q 45 60 75 50 Q 85 40 105 50 Q 120 45 135 60 Q 155 70 150 95 Q 165 105 160 120 L 70 125 Z" 
              fill="#5A6A7C" opacity="0.9"/>
        <!-- Lightning bolt -->
        <polygon points="105,135 100,160 110,160 95,185 115,155 105,155" fill="#FFE62E" filter="url(#stormShadow)"/>
      </svg>
    `;
  } else if (
    condition_lower.includes("fog") ||
    condition_lower.includes("mist")
  ) {
    // Fog - Layered clouds
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon fog">
        <defs>
          <filter id="fogShadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.2"/>
          </filter>
        </defs>
        <ellipse cx="70" cy="70" rx="35" ry="28" fill="#A8B8C8" opacity="0.8" filter="url(#fogShadow)"/>
        <ellipse cx="130" cy="75" rx="38" ry="30" fill="#9BA8B8" opacity="0.8" filter="url(#fogShadow)"/>
        <ellipse cx="100" cy="55" rx="32" ry="26" fill="#B0C0D0" opacity="0.8" filter="url(#fogShadow)"/>
        <!-- Fog layers -->
        <line x1="40" y1="115" x2="160" y2="115" stroke="#C0CED8" stroke-width="6" opacity="0.6" stroke-linecap="round" filter="url(#fogShadow)"/>
        <line x1="50" y1="135" x2="170" y2="135" stroke="#B8C8D2" stroke-width="6" opacity="0.5" stroke-linecap="round" filter="url(#fogShadow)"/>
        <line x1="35" y1="155" x2="165" y2="155" stroke="#C8D4DC" stroke-width="5" opacity="0.4" stroke-linecap="round" filter="url(#fogShadow)"/>
      </svg>
    `;
  } else if (condition_lower.includes("humid")) {
    // Humid - Cloud with droplet
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon humid">
        <defs>
          <filter id="humidShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.25"/>
          </filter>
        </defs>
        <path d="M 60 100 Q 50 65 85 55 Q 100 40 120 50 Q 140 45 155 60 Q 175 70 170 95 Q 180 110 160 120 L 70 120 Q 50 120 45 105 Z" 
              fill="#B8D4E8" filter="url(#humidShadow)"/>
        <!-- Water droplet -->
        <path d="M 100 135 Q 95 140 95 150 Q 95 165 100 175 Q 105 165 105 150 Q 105 140 100 135 Z" 
              fill="#4A9EFF" filter="url(#humidShadow)"/>
      </svg>
    `;
  } else {
    // Default - Partly cloudy sun
    svg = `
      <svg viewBox="0 0 200 200" width="${width}" height="${height}" class="icon default">
        <defs>
          <radialGradient id="defaultSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:#FFE62E;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#FDB813;stop-opacity:1" />
          </radialGradient>
          <filter id="defaultShadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.25"/>
          </filter>
        </defs>
        <circle cx="70" cy="70" r="35" fill="url(#defaultSun)"/>
        <path d="M 100 110 Q 90 80 120 75 Q 140 70 155 85 Q 170 100 160 120 L 90 120 Q 75 120 70 110 Z" 
              fill="#C4CED4" filter="url(#defaultShadow)" opacity="0.9"/>
      </svg>
    `;
  }

  return svg;
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function showLoader(show) {
  loader.style.display = show ? "block" : "none";
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

function hideError() {
  errorMessage.style.display = "none";
}
// Show Initial Message
function showInitialMessage() {
  document.getElementById("resultsTitle").style.display = "none";
  forecastGrid.innerHTML = "";
  document.getElementById("forecastTitle").textContent = "Forecast";
}
