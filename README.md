# WeatherNow – JavaScript AJAX Weather App

This project is part of the JavaScript module (Project 2).
It is a single-page weather application that retrieves live weather data using AJAX (Fetch API) from the WeatherAPI.com REST service.

---

## Features
- Search weather by city name
- AJAX fetch using async/await
- Loading indicator
- Error handling (empty input, invalid city, network errors)
- Displays:
  - Temperature (°C)
  - Feels-like temperature
  - Condition text + icon
  - Humidity
  - Wind speed
- Fully dynamic UI (no page reload)
- Clean and minimal layout

---

## Technologies
- HTML
- CSS
- JavaScript (Fetch API)
- WeatherAPI.com (Current Weather API)

---

## Project Structure
index.html     → Main HTML file
style.css      → Styling and layout
script.js      → JavaScript logic + AJAX
README.md      → Documentation

---

## How to Run
1. Open the project folder in VS Code.
2. Run using Live Server **or** open `index.html` directly in any browser.
3. Add your WeatherAPI key inside `script.js`:

```js
const API_KEY = "YOUR_API_KEY_HERE";
```

---

## API Example (safe placeholder)
```
https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY_HERE&q=Perth&aqi=no
```

---

## Demo
https://memvin.github.io/weather-app-ajax/

---

## Self-Assessment (Rubric)
- Core Functionality: ✔  
- API Integration: ✔  
- Layout & Interaction: ✔  
- Code Quality: ✔  
- Documentation: ✔  
- Demo Video: ✔  

---

## Summary
WeatherNow is a simple AJAX-based weather application demonstrating API integration, async JavaScript, DOM manipulation, error handling, and clean UI structure using HTML, CSS, and JavaScript.
