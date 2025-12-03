// ===== CONFIG =====
const API_KEY = "02d3d421420d41199e6101642250312";
const WEATHER_URL = "https://api.weatherapi.com/v1/current.json";

// ===== DOM ELEMENTS =====
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

// ===== EVENT LISTENERS =====
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  fetchWeather(city);
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

// ===== MAIN WEATHER FUNCTION =====
async function fetchWeather(city) {
  clearOutput();
  setLoading(true);

  try {
    const response = await fetch(
      `${WEATHER_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`
    );

    const data = await response.json();

    if (!response.ok || data.error) {
      const msg = data.error && data.error.message
        ? data.error.message
        : "City not found.";
      throw new Error(msg);
    }

    renderWeather(data);
  } catch (error) {
    showError(error.message);
  } finally {
    setLoading(false);
  }
}

// ===== UI FUNCTIONS =====
function setLoading(isLoading) {
  searchBtn.disabled = isLoading;
  statusEl.textContent = "";
  statusEl.classList.remove("error");

  if (isLoading) {
    statusEl.innerHTML = `<span class="spinner"></span> Loading...`;
  }
}

function clearOutput() {
  statusEl.textContent = "";
  resultsEl.innerHTML = "";
}

function showError(msg) {

  statusEl.textContent = msg;
  statusEl.classList.add("error");

  resultsEl.innerHTML = "";

  const card = document.createElement("div");
  card.className = "weather-card";
  card.style.border = "1px solid #b91c1c";
  card.style.color = "#b91c1c";
  card.style.textAlign = "center";
  card.textContent = msg;

  resultsEl.appendChild(card);
}

function renderWeather(data) {
  const card = document.createElement("div");
  card.className = "weather-card";

  card.innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <div style="display:flex;align-items:center;gap:1rem;margin-top:0.5rem;">
        <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
        <div>
          <p class="temperature">${Math.round(data.current.temp_c)}°C</p>
          <p>${data.current.condition.text}</p>
          <p>Feels like ${Math.round(data.current.feelslike_c)}°C</p>
        </div>
    </div>
    <p style="margin-top:1rem;">Humidity: ${data.current.humidity}%</p>
    <p>Wind: ${data.current.wind_kph} km/h</p>
  `;

  resultsEl.appendChild(card);
}
