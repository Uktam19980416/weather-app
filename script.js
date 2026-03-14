const getWeatherBtn = document.getElementById('get-weather-btn')
const locationSelector = document.getElementById('location-selector')

const mainTemp = document.getElementById('main-temperature')
const locationCity = document.getElementById('location')
const weatherMain = document.getElementById('weather-main')
const humidity = document.getElementById('humidity')
const feelsLike = document.getElementById('feels-like')
const wind = document.getElementById('wind')
const icon = document.getElementById('weather-icon')
const windGust = document.getElementById('wind-gust')
const weatherInfoContainer = document.getElementById('weather-info')
const compassArrow = document.getElementById('compass-arrow')

const getWeather = async (city) => {
  try {
    const response = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${encodeURIComponent(city)}`)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching weather data:', error)
    alert('Failed to fetch weather data. Please try again later.')
  }
}

const showWeather = async (city) => {
  const data = await getWeather(city)
  if (!data) return

  locationCity.innerText = data.name || "N/A";
  mainTemp.innerText = data.main?.temp !== undefined ? `${data.main.temp}°C` : "N/A";
  weatherMain.innerText = data.weather?.[0]?.main || "N/A";
  humidity.innerText = data.main?.humidity !== undefined ? `Humidity: ${data.main.humidity}%` : "N/A";
  feelsLike.innerText = data.main?.feels_like !== undefined ? `Feels Like: ${data.main.feels_like}°C` : "N/A";
  wind.innerText = data.wind?.speed !== undefined ? `Wind: ${data.wind.speed} m/s` : "N/A";
  windGust.innerText = data.wind?.gust !== undefined ? `Gust: ${data.wind.gust} m/s` : "N/A";

  icon.src = data.weather?.[0]?.icon || "";
  icon.alt = data.weather?.[0]?.main || "";

  updateCompassArrow(data)
}

getWeatherBtn.addEventListener('click', () => {
  const selectedCity = locationSelector.value
  if (!selectedCity) {
    alert('Please select a city.')
  }
  showWeather(selectedCity)
  // Ensure the weather panel is visible once we have valid data
  weatherInfoContainer.style.display = 'block'
})

function updateCompassArrow(data) {
  if (data.wind?.deg !== undefined) {
    compassArrow.style.transform = `rotate(${data.wind.deg}deg)`;
  } else {
    compassArrow.style.transform = `rotate(0deg)`;
  }
}

