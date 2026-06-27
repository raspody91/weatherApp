const inputResult = document.getElementById("cityInput")
const selectResult = document.getElementById("unitSelect")
const search = document.getElementById("searchBtn")

const cityName = document.getElementById("cityName")
const country = document.getElementById("country")
const temp = document.getElementById("temp")
const tempUnit = document.getElementById("tempUnit")
const skyInfo = document.getElementById('description')
const windSpeed = document.getElementById('windSpeed')
const windSpeedMetrics = document.getElementById('metricWind')

const apiKey = '8a8a357f1ba2979dd81ed791437d5758';

let url

const weather = async (citynme, temperature) => {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${citynme}&units=${temperature}&appid=${apiKey}`
    let tempDataUnit;
    let windDataUnit;
    if (temperature === `metric`) {
        tempDataUnit = 'C'
        windDataUnit = 'M/s'
    }else if (temperature === "imperial") {
        tempDataUnit = "F"
        windDataUnit = 'F/s'
    }else {
        windDataUnit = 'M/s'
        tempDataUnit = "K"
    }

    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("error #!" + response.status)
        }
        const data = await response.json()
        cityName.textContent = data.name
        country.textContent = data.sys.country
        temp.textContent = data.main.temp
        tempUnit.textContent = tempDataUnit
        skyInfo.textContent = data.weather[0].description
        windSpeed.textContent = data.wind.speed
        windSpeedMetrics.textContent = windDataUnit
    }
    
    
    
    catch(error) {
        console.log("Errorororororo")
    }
}

search.addEventListener('click', () => {
    const city = inputResult.value
    const tempUnitsSelect = selectResult.value
    weather(city, tempUnitsSelect)
})

selectResult.addEventListener('change', () => {
    const city = inputResult.value
    const tempUnitsSelect = selectResult.value
    weather(city, tempUnitsSelect)
})

inputResult.addEventListener('change', () => {
    const city = inputResult.value
    const tempUnitsSelect = selectResult.value
    weather(city, tempUnitsSelect)
})