const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityText = document.getElementById("city");
const tempText = document.getElementById("temp");
const conditionText = document.getElementById("condition");
const errorText = document.getElementById("error");

const historyList = document.getElementById("history");
const log = document.getElementById("log");

function logger(msg){
    console.log(msg);
    log.textContent += msg + "\n";
}

logger("1️⃣ Script Loaded");

const defaultCities = ["Delhi","Mumbai","London","Tokyo","New York"];

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === ""){
        errorText.textContent = "⚠️ Please enter a city name";
        return;
    }

    fetchWeather(city);
});


async function fetchWeather(city){

logger("2️⃣ Fetch Started");

try{

// STEP 1: Get coordinates of city
const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

const geoData = await geoRes.json();

if(!geoData.results){
throw new Error("❌ City not found");
}

const lat = geoData.results[0].latitude;
const lon = geoData.results[0].longitude;


// STEP 2: Get weather
const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);

const weatherData = await weatherRes.json();

displayWeather(city, weatherData.current_weather.temperature);

saveHistory(city);

}
catch(err){

errorText.textContent = err.message;
logger("❌ Error occurred");

}

logger("3️⃣ Fetch Completed");

}


// Display Weather
function displayWeather(city,temp){

cityText.textContent = "City: " + city;
tempText.textContent = "Temperature: " + temp + " °C";
conditionText.textContent = "Weather: Clear";

}


// Save History
function saveHistory(city){

let history = JSON.parse(localStorage.getItem("cities")) || [];

if(!history.includes(city)){
history.push(city);
localStorage.setItem("cities", JSON.stringify(history));
}

loadHistory();

}


// Load History
function loadHistory(){

historyList.innerHTML = "";

let history = JSON.parse(localStorage.getItem("cities"));

if(!history){
history = defaultCities;
}

history.forEach(city => {

let li = document.createElement("li");
li.textContent = city;

li.addEventListener("click", () => {
fetchWeather(city);
});

historyList.appendChild(li);

});

}

loadHistory();

logger("4️⃣ Script End");