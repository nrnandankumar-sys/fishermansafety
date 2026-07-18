const apiKey = "YOUR_API_KEY";
const city = "Pulivendula";

async function loadForecast(){

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=00635e07f8b20b8f0d5335fc43245700&units=metric`
        );

        const data = await response.json();

        const forecast = document.getElementById("forecast");
        forecast.innerHTML = "";

        
        const fiveDays = data.list.filter(item =>
            item.dt_txt.includes("12:00:00")
        );

        fiveDays.forEach(day => {

            const date = new Date(day.dt_txt);

            const options = {
                weekday: "short"
            };

            const dayName = date.toLocaleDateString("en-US", options);

            forecast.innerHTML += `
            <div class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px;  solid #ccc; border-radius: 10px; ">

                <h3>${dayName}</h3>

                <p>${day.main.temp} °C</p>

                <p>${day.weather[0].main}</p>

                <p>${day.weather[0].description}</p>

                <p>Humidity: ${day.main.humidity}%</p>

                <p>Wind: ${day.wind.speed} m/s</p>

            </div>
            `;
        });
        
    }

    catch(error){

        console.log(error);

        document.getElementById("forecast").innerHTML =
        "<h3>Unable to load forecast.</h3>";
    }

}

loadForecast();