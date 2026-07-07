// =============================
// API Key
// =============================

const API_KEY = "YOUR_API_KEY";

// =============================
// DOM Elements
// =============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

// =============================
// Fetch Weather
// =============================

async function getWeather(city){

    if (API_KEY === "YOUR_API_KEY") {

    alert("Please add your OpenWeather API key in weather.js");

    return;

}

    try{

        // Loading State
        cityName.textContent = "Loading...";
        temperature.textContent = "--";
        humidity.textContent = "--";
        wind.textContent = "--";
        condition.textContent = "--";
        weatherIcon.src = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if(!response.ok){

            throw new Error(data.message);

        }

        // Weather Data
        cityName.textContent = data.name;

        temperature.textContent =
        `${Math.round(data.main.temp)} °C`;

        humidity.textContent =
        `${data.main.humidity} %`;

        wind.textContent =
        `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        // Weather Condition
        const weather = data.weather[0].main;

        // Weather Icon
        const icon = data.weather[0].icon;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

        weatherIcon.alt = weather;

        // Weather Emoji
        let emoji = "";

        switch(weather){

            case "Clear":
                emoji = "☀️";
                break;

            case "Clouds":
                emoji = "☁️";
                break;

            case "Rain":
                emoji = "🌧️";
                break;

            case "Drizzle":
                emoji = "🌦️";
                break;

            case "Thunderstorm":
                emoji = "⛈️";
                break;

            case "Snow":
                emoji = "❄️";
                break;

            case "Mist":
            case "Fog":
            case "Haze":
                emoji = "🌫️";
                break;

            default:
                emoji = "🌍";

        }

        condition.textContent =
        `${emoji} ${weather}`;

    }

    catch(error){

        weatherIcon.src = "";

        alert("Error: " + error.message);

    }

}

// =============================
// Search Button
// =============================

searchBtn.addEventListener("click", function(){

    const city = cityInput.value.trim();

    if(city === ""){

        alert("Please enter a city name.");

        return;

    }

    getWeather(city);

    cityInput.value = "";

    cityInput.focus();

});

// =============================
// Enter Key Support
// =============================

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        searchBtn.click();

    }

});

// =============================
// Default City
// =============================

getWeather("Delhi");