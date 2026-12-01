const API_KEY = "3949a42626c1436797920301260909";

async function getWeather() {

    const location = document.getElementById("locationInput").value;

    const error = document.getElementById("error");

    // Check if input is empty
    if (location === "") {
        error.textContent = "Please enter a city name.";
        return;
    }

    error.textContent = "";

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        // If WeatherAPI returns an error
        if (data.error) {
            error.textContent = data.error.message;
            return;
        }

        // Location
        document.getElementById("city").textContent =
            `${data.location.name}, ${data.location.country}`;

        // Temperature
        document.getElementById("temperature").textContent =
            `${data.current.temp_c}°C`;

        // Weather condition
        document.getElementById("condition").textContent =
            data.current.condition.text;

        // Weather icon
        document.getElementById("weatherIcon").src =
            "https:" + data.current.condition.icon;

        // Feels like
        document.getElementById("feelsLike").textContent =
            data.current.feelslike_c;

        // Humidity
        document.getElementById("humidity").textContent =
            data.current.humidity;

        // Wind
        document.getElementById("wind").textContent =
            data.current.wind_kph;

    } 
    
    catch (err) {

        error.textContent =
            "Something went wrong. Please try again.";

        console.log(err);
    }
}