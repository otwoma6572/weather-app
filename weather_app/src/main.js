import './style.css'

const city = document.getElementById("city");
const search = document.getElementById("search");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const wind = document.getElementById("wind");
const mess = document.getElementById("mess");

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
  "&current=temperature_2m, wind_speed_10m";

  const response = await fetch (url);
  const data = await response.json();

  return data.current

}

console.log("testing developer");