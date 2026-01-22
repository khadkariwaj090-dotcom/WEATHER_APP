let inputname = document.getElementById("input");
let result = document.getElementById("result");
let error = document.getElementById("error");
let buttonsearch = document.getElementById("buttonsearch");


buttonsearch.addEventListener("click", async function () {
    result.innerHTML = "";
    error.textContent = "";

    let city = inputname.value.trim();
    if (city === "") {
        error.textContent = "Please enter the city";
        return;
    }

    result.textContent = `Loading weather for ${city}...`;
    buttonsearch.disabled = true;

    try {
        
        await fetchWeather(city);

    } catch (err) {
        console.error(err);
        error.textContent = "Something went wrong. Try again.";
        result.innerHTML = "";
    } finally {
        buttonsearch.disabled = false;
    }
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`search.php?city=${encodeURIComponent(city)}`);

        if (!response.ok) {
            const errText = await response.text();
            error.textContent = errText;
            result.innerHTML = "";
            return;
        }

        const cityData = await response.json();

        
        if (cityData.error) {
            error.textContent = cityData.error;
            result.innerHTML = "";
            return;
        }

        
        showWeather(cityData);

    } catch (err) {
        console.error(err);
        error.textContent = "Failed to fetch weather data.";
        result.innerHTML = "";
    }
}

function showWeather(data) {
    result.innerHTML = ""; 

    const card = document.createElement("div");
    card.classList.add("city-card");

    const today = new Date().toDateString();
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    card.innerHTML = `
        <p>${today}</p>
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <img src="${icon}" alt="weather icon" style="width:100px;height:100px;">
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Pressure: ${data.main.pressure} hPa</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
        <p>Wind Direction: ${data.wind.deg}°</p>
    `;

    result.appendChild(card);
}
const DEFAULT_CITY = "Milton Keynes";

window.addEventListener("load", () => {
    inputname.value = DEFAULT_CITY;
    fetchWeather(DEFAULT_CITY);
});