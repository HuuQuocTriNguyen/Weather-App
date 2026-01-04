const getWeather = document.getElementById("getWeather")
const getResult = document.getElementById('result')
const APIKey = '3b6a77b28d078ad2aefac432eb987d6c';

getWeather.addEventListener('click', async () => {
    const getCity = document.getElementById("cityInput").value;
    if (!getCity) {
        getResult.innerHTML = "<h3>Be a good boy/girl and type in the city</h3>"
        return;
    }

    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${getCity}&appid=${APIKey}&units=metric`);
        if (!res.ok) {
            throw new Error("City Not found")
        }

        const data = await res.json();

        getResult.innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather condition: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `
    } catch(error) {
        getResult.textContent = error.message;
    }
})
