
// ======================================
// SKYCAST - WEATHER APPLICATION
// ======================================

// API CONFIGURATION
const API_KEY = "fb3794688d874537a0f113102261812";
const API_URL = "https://api.weatherapi.com/v1/current.json";

// HTML ELEMENTS
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

let weatherData = null;
let isCelsius = true;


// ======================================
// FETCH WEATHER DATA
// ======================================

async function getWeather(city) {

    if (!city.trim()) {
        message.textContent = "Please enter a city name.";
        return;
    }

    try {

        searchBtn.disabled = true;
        searchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
        message.textContent = "Fetching weather information...";

        const url = `${API_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`;

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Unable to fetch weather.");
        }

        weatherData = data;

        displayWeather(data);

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message || "Something went wrong. Please try again.";

    } finally {

        searchBtn.disabled = false;
        searchBtn.innerHTML = 'Search <i class="fa-solid fa-arrow-right"></i>';

    }
}


// ======================================
// DISPLAY WEATHER INFORMATION
// ======================================

function displayWeather(data) {

    const location = data.location;
    const current = data.current;

    // LOCATION
    document.getElementById("cityName").textContent = location.name;
    document.getElementById("countryName").textContent =
        `${location.region ? location.region + ", " : ""}${location.country}`;

    // TEMPERATURE
    updateTemperature();

    // WEATHER CONDITION
    document.getElementById("condition").textContent =
        current.condition.text;

    document.getElementById("weatherIcon").src =
        "https:" + current.condition.icon;

    document.getElementById("weatherIcon").alt =
        current.condition.text;

    // FEELS LIKE
    document.getElementById("feelsLike").textContent =
        `${isCelsius ? current.feelslike_c : current.feelslike_f}°${isCelsius ? "C" : "F"}`;

    // HUMIDITY
    document.getElementById("humidity").textContent =
        current.humidity;

    // WIND
    document.getElementById("wind").textContent =
        current.wind_kph;

    // PRESSURE
    document.getElementById("pressure").textContent =
        current.pressure_mb;

    // UV INDEX
    document.getElementById("uv").textContent =
        current.uv;

    // VISIBILITY
    document.getElementById("visibility").textContent =
        current.vis_km;

    // CLOUD COVER
    document.getElementById("cloud").textContent =
        current.cloud;

    // LOCAL DATE AND TIME
    const localDateTime = new Date(
        location.localtime.replace(" ", "T")
    );

    document.getElementById("localDate").textContent =
        localDateTime.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    document.getElementById("localTime").textContent =
        location.localtime.split(" ")[1];

    // LAST UPDATED
    document.getElementById("updatedTime").textContent =
        "Updated: " + current.last_updated.split(" ")[1];

    // AIR QUALITY
    displayAirQuality(current.air_quality);

    // DYNAMIC WEATHER BACKGROUND
    changeBackground(current.condition.text);

}


// ======================================
// TEMPERATURE CONVERSION
// ======================================

function updateTemperature() {

    if (!weatherData) return;

    const current = weatherData.current;

    document.getElementById("temperature").textContent =
        isCelsius ? current.temp_c : current.temp_f;

    document.getElementById("degree").textContent =
        isCelsius ? "°C" : "°F";

    document.getElementById("feelsLike").textContent =
        `${isCelsius ? current.feelslike_c : current.feelslike_f}°${isCelsius ? "C" : "F"}`;
}


// ======================================
// CELSIUS / FAHRENHEIT TOGGLE
// ======================================

document.getElementById("unitToggle").addEventListener("click", () => {

    isCelsius = !isCelsius;

    document.getElementById("unitToggle").textContent =
        isCelsius ? "°C / °F" : "°F / °C";

    updateTemperature();

});


// ======================================
// AIR QUALITY INFORMATION
// ======================================

function displayAirQuality(air) {

    const aqiElement = document.getElementById("aqi");
    const statusElement = document.getElementById("aqiStatus");

    if (!air || air["us-epa-index"] === undefined) {

        aqiElement.textContent = "N/A";
        statusElement.textContent = "Data unavailable";
        return;

    }

    const aqi = air["us-epa-index"];

    const aqiLabels = {
        1: "Good",
        2: "Moderate",
        3: "Unhealthy for sensitive groups",
        4: "Unhealthy",
        5: "Very Unhealthy",
        6: "Hazardous"
    };

    aqiElement.textContent = aqi;
    statusElement.textContent = aqiLabels[aqi] || "Unknown";

}


// ======================================
// DYNAMIC BACKGROUND
// ======================================

function changeBackground(condition) {

    const weather = condition.toLowerCase();

    let background;

    if (weather.includes("rain") ||
        weather.includes("drizzle") ||
        weather.includes("storm") ||
        weather.includes("thunder")) {

        background = `
            radial-gradient(ellipse at 15% 10%, #123f60, transparent 45%),
            radial-gradient(ellipse at 90% 70%, #252052, transparent 40%),
            #081426
        `;

    } else if (weather.includes("sun") ||
               weather.includes("clear")) {

        background = `
            radial-gradient(ellipse at 15% 10%, #754c2d, transparent 45%),
            radial-gradient(ellipse at 90% 70%, #34366c, transparent 40%),
            #081426
        `;

    } else if (weather.includes("snow") ||
               weather.includes("ice")) {

        background = `
            radial-gradient(ellipse at 15% 10%, #365875, transparent 45%),
            radial-gradient(ellipse at 90% 70%, #333d70, transparent 40%),
            #081426
        `;

    } else {

        background = `
            radial-gradient(ellipse at 15% 10%, #15355c, transparent 40%),
            radial-gradient(ellipse at 90% 60%, #252052, transparent 35%),
            #081426
        `;

    }

    document.body.style.background = background;

}


// ======================================
// SEARCH BUTTON
// ======================================

searchBtn.addEventListener("click", () => {

    getWeather(cityInput.value.trim());

});


// ======================================
// ENTER KEY SEARCH
// ======================================

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        getWeather(cityInput.value.trim());
    }

});


// ======================================
// QUICK CITY SEARCH
// ======================================

document.querySelectorAll(".city-chip").forEach(button => {

    button.addEventListener("click", () => {

        const city = button.dataset.city;

        cityInput.value = city;

        getWeather(city);

    });

});


// ======================================
// INITIAL WEATHER
// ======================================

getWeather("London");
