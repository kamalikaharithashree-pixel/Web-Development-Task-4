const apiKey = "3bc862c49b1d4823489785761da3f514";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherInfo = document.getElementById("weather-info");
const errorMessage = document.getElementById("error-message");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

// Fetch data using async/await
async function getWeather(city) {
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    
    try {
        // Clear old messages and hide data
        errorMessage.textContent = "";
        weatherInfo.classList.add("hidden");

        const response = await fetch(url);
        
        // Handle network errors
        if (!response.ok) {
            throw new Error("City not found. Try again.");
        }

        const data = await response.json();
        renderWeather(data);

    } catch (error) {
        errorMessage.textContent = error.message;
    }
}

// Parse and show nested data
function renderWeather(data) {
    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temp").textContent = data.main.temp;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("wind").textContent = data.wind.speed;
    
    weatherInfo.classList.remove("hidden");
}
