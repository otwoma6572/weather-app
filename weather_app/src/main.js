import './style.css'

const city = document.getElementById("city");
const search = document.getElementById("search");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const wind = document.getElementById("wind");
const mess = document.getElementById("mess");
const clear = document.getElementById("clear");

// this convert cityName to coordinates 
async function getCoordinates(cityText){
  const url=
  "https://geocoding-api.open-meteo.com/v1/search?name="+
  encodeURIComponent(cityText)+
  "&count=1"

  const response = await fetch(url);
  const data = await response.json();
  if(!data.results){
    return null;
  }
  return data.results[0];

}
// we get the weather using the cordinates 
async function getWeather (latitude, longitude){
  const url =
  "https://api.open-meteo.com/v1/forecast?latitude="+
  latitude+
  "&longitude="+
  longitude+
  "&current=temperature_2m,wind_speed_10m";

  const response = await fetch(url);
  const data = await response.json();

  return data.current

}

// search button will join the two async function 
search.addEventListener("click", async function(){
  const cityText = city.value.trim();
  if (cityText === ""){
    mess.textContent="Please enter a city";
    return;
  }
  mess.textContent="";
  try {
  const place = await getCoordinates(cityText);
  if (place === null){
    mess.textContent="City not found"
    clear.hidden=false;
    return;
  }
  // shows the weather on the page 
  const weather = await getWeather (place.latitude, place.longitude);
  cityName.textContent= place.name + " ," + place.country;
  temp.textContent = "Temperature: " + weather.temperature_2m + " ℃";
  wind.textContent= "Wind: " + weather.wind_speed_10m + " km/h";
  const now = new Date();
  const formatted = `${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`;
  document.getElementById("search-timestamp").textContent = `Searched: ${formatted}`;
  clear.hidden=false; 
}catch (error){
  mess.textContent="Could not get weather. Check on intenet and try again";
  cityName.textContent="";
  temp.textContent="";
  wind.textContent="";
  clear.hidden=false;
}

});
// by pressing enter it still works 
city.addEventListener ("keydown", function (event){
  if (event.key=== "Enter"){
    search.click();
  }
});
// clear button 
clear.addEventListener("click", function(){
  cityName.textContent="";
  temp.textContent="";
  wind.textContent="";
  mess.textContent="";
  city.value="";
  document.getElementById("search-timestamp").textContent = "";
})

function updateClock() {
  const now = new Date();
  document.getElementById("live-clock").textContent = now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);