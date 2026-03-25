// DOM Elements
const fetchBtn = document.getElementById("fetch-weather-btn");
const loadingEl = document.getElementById("loading");
const weatherDataEl = document.getElementById("weather-data");
const errorEl = document.getElementById("error");

const tempEl = document.getElementById("temp");
const windEl = document.getElementById("wind");

// Fetch Weather logic
fetchBtn.addEventListener("click", () => {
    // 1. Show loading state, hide others
    loadingEl.classList.remove("hidden");
    weatherDataEl.classList.add("hidden");
    errorEl.classList.add("hidden");

    // Using a free public API for London's current weather
    const apiUrl = "https://api.open-meteo.com/v1/forecast?latitude=51.5085&longitude=-0.1257&current_weather=true";

    // 2. Fetch data
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            // 3. Show data state, hide loading
            loadingEl.classList.add("hidden");
            weatherDataEl.classList.remove("hidden");
            
            // Populate data
            tempEl.textContent = data.current_weather.temperature;
            windEl.textContent = data.current_weather.windspeed;
        })
        .catch(error => {
            // 4. Show error state, hide loading
            console.error("Fetch error:", error);
            loadingEl.classList.add("hidden");
            errorEl.classList.remove("hidden");
        });
});
