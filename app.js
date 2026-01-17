const value = document.getElementById("getCity")
const temp = document.getElementById("temp")
const cityName = document.getElementById("cityName")
const date = document.getElementById("date")
const windSpeed = document.getElementById("windSpeed")
const humidity = document.getElementById("Humidity")
const uv = document.getElementById("uvIndex")
const visibitlity = document.getElementById("visibility")
const pressure = document.getElementById("Pressure")
const dew = document.getElementById("Dew")
const isDayOrNight = document.getElementById("isDayOrNight")
const today = new Date();
const currentDay = today.getDay();
const currentDateNum = today.getDate();
const currentMonth = today.getMonth();
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const currentDate = `${days[currentDay]}, ${months[currentMonth]} ${currentDateNum}`;
date.textContent = currentDate;
const defaultCity = "Karachi";

async function getCity() {
    const city = value.value || defaultCity;
    try {
        let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=22fe705fb26e4a46806142631261301&q=${city}&aqi=no`)
        let data = await response.json()
        windSpeed.textContent = `${data.current.wind_kph} kph`
        humidity.textContent = `${data.current.humidity}% `
        visibitlity.textContent = `${data.current.vis_miles}`
        uv.textContent = `${data.current.uv}`
        dew.textContent = `${data.current.dewpoint_f}°F`
        pressure.textContent = `${data.current.pressure_mb} `
        cityName.textContent = city
        temp.textContent = data.current.temp_c
        value.value = "";
        if (data.current.is_day === 0) {
            isDayOrNight.textContent = "dark_mode"
        }
        else {
            isDayOrNight.textContent = "light_mode"
        }
    } catch {
        alert('City not found')
    }
}
window.onload = () => {
    getCity();
};


