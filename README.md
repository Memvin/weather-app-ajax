# WeatherNow – JavaScript AJAX Weather App

This project is part of the JavaScript module (Project 2).
It is a single-page weather application that uses AJAX (Fetch API) to retrieve live weather data from the WeatherAPI.com REST API.

---

## Features
- Search weather by city name
- AJAX fetch using async/await
- Loading indicator
- Error handling (empty input, invalid city, API/network failures)
- Displays:
  - Temperature (°C)
  - Feels-like temperature
  - Condition text and icon
  - Humidity
  - Wind speed
- Fully dynamic UI (no page reload)
- Clean, minimal layout

---

## Technologies
- HTML
- CSS
- JavaScript (Fetch API)
- WeatherAPI.com – Current Weather API

---

## Project Structure
index.html     → Main HTML file
style.css      → Styling and layout
script.js      → JavaScript logic + AJAX
README.md      → Documentation

---

## How to Run
1. Open the folder in VS Code.
2. Run using Live Server or open index.html directly in a browser.
3. Add your WeatherAPI key inside script.js:

   const API_KEY = "02d3d421420d41199e6101642250312";

---

## API Example
https://api.weatherapi.com/v1/current.json?key=02d3d421420d41199e6101642250312&q=Perth&aqi=no

---

## Demo Video
Add your video link here.

---

## Self-Assessment (Rubric)
- Core Functionality: ✔
- API Integration: ✔
- Layout & Interaction: ✔
- Code Quality: ✔
- Documentation: ✔
- Demo Video: will be added before submission

---

## Summary
WeatherNow is a simple AJAX-based weather application that demonstrates real-time API integration, dynamic DOM updates, error handling, and a clean user interface using HTML, CSS, and JavaScript.
