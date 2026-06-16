// API Key
const API_KEY = "1aa0c8b65ec741cb88d21735261606";

// Get elements from HTML
const cityInput = document.getElementById("cityInput");
const fetchBtn = document.getElementById("fetchBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const errorMsg = document.getElementById("errorMsg");
const resultDiv = document.getElementById("result");
const quickBtns = document.querySelectorAll(".quick-btn");

// Weather result elements
const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const weatherIcon = document.getElementById("weatherIcon");
const tempC = document.getElementById("tempC");
const conditionText = document.getElementById("conditionText");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

// Hide all sections
function hideAll() {
  loadingDiv.classList.add("hidden");
  errorDiv.classList.add("hidden");
  resultDiv.classList.add("hidden");
}

function showLoading() {
  hideAll();
  loadingDiv.classList.remove("hidden");
}
function showError(message) {
  hideAll();
  errorMsg.textContent = message;
  errorDiv.classList.remove("hidden");
}
function showResult() {
  hideAll();
  resultDiv.classList.remove("hidden");
}

// Get weather data
function getWeather(city) {
  const url =
    `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;
  showLoading();

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found. Please try another city.");
      }
      return response.json();
    })
    .then(data => {
      displayWeather(data);
    })

    .catch(error => {
      showError(error.message);

    });
}

// Show weather data
function displayWeather(data) {

  cityName.textContent = data.location.name;
  countryName.textContent = data.location.country;

  weatherIcon.src =
    "https:" +
    data.current.condition.icon.replace("64x64", "128x128");

  weatherIcon.alt = data.current.condition.text;

  tempC.textContent = Math.round(data.current.temp_c);
  conditionText.textContent = data.current.condition.text;

  feelsLike.textContent =
    Math.round(data.current.feelslike_c) + "°C";

  humidity.textContent =
    data.current.humidity + "%";

  wind.textContent =
    data.current.wind_kph + " km/h";

  showResult();
}

// Search button
fetchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name!");
    return;
  }
  getWeather(city);
});

// Enter key
cityInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    fetchBtn.click();
  }
});

// Quick city buttons
quickBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const city = btn.getAttribute("data-city");
    cityInput.value = city;
    getWeather(city);
  });
});

