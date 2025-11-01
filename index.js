const search = document.getElementById("search");
const degree = document.querySelector(".first-part .details .degree p");
const feels = document.querySelector(".weather-metrics .feels .weather-deg");
const humidity = document.querySelector(
  ".weather-metrics .humidity .weather-deg"
);
const wind = document.querySelector(".weather-metrics .wind .weather-deg")
const precipition = document.querySelector(".weather-metrics .precipition .weather-deg")
const hours = document.querySelectorAll(".hours > div")
const days = document.querySelectorAll(".days > div")
const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri" , "Sat"]
const input = document.getElementById("cities")
const city = document.querySelector(".first-part .details .city p");
const date = document.querySelector(".city .unactive")

async function getData(lat,lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=precipitation,relative_humidity_2m,apparent_temperature,temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_min,temperature_2m_max,weather_code`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

async function showData(result) {
    console.log(result);
    city.innerHTML = result.name + ", " + result.country
  const data = await getData(result.latitude,result.longitude);
  degree.innerHTML =
    data.current.temperature_2m + data.current_units.temperature_2m;
  feels.innerHTML =
    data.current.apparent_temperature + data.current_units.apparent_temperature;
  humidity.innerHTML =
    data.current.relative_humidity_2m + data.current_units.relative_humidity_2m;
  console.log(humidity);
 wind.innerHTML = data.current.wind_speed_10m + data.current_units.wind_speed_10m;
 precipition.innerHTML = data.current.precipitation + data.current_units.precipitation;
 new Date().toDateString;
 date.innerHTML = new Date();

const now=(new Date()).getHours()
 for (let i = 0; i < 8; i++) {
    const index = i + now
    console.log(hours[i]);
    hours[i].querySelector("div p").innerHTML = index
    hours[i].querySelector(".deg p").innerHTML = data.hourly.temperature_2m[index]
    
 }

//  const day=(new Date()).getDay()
 for (let i = 0; i < 7; i++) {
    const index =i;
    const day = (new Date(data.daily.time[index])).getDay()
    days[i].querySelector("div p").innerHTML = daysOfWeek[day]
    days[i].querySelectorAll(".degr p")[0].innerHTML = data.daily.temperature_2m_min[index]
    days[i].querySelectorAll(".degr p")[1].innerHTML = data.daily.temperature_2m_max[index]	
 }
}

// showData();
async function geo(e) {
    const city = input.value.trim()  
    const url= "https://geocoding-api.open-meteo.com/v1/search?name="+ city
     try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    showData(result.results[0])
  } catch (error) {
    console.error(error.message);
  }
}

search.addEventListener('click', geo)