
const weather_form = document.querySelector(".weather_form")
const city_input = document.querySelector(".city_input")
const card = document.querySelector(".card")
const api_key = "6c7c3a7c7cb8770c91470016866ce03a"
const error = document.getElementById("error")

weather_form.addEventListener('submit', async event =>{
    event.preventDefault()

    const city = city_input.value

    if(city){
        try{
            const weather_data = await getWeather_info(city);


            display_info(weather_data);

        }catch (error){
            console.error(error)
            display_error(`error: ${error}`)
        }
        
    }
    else{
        display_error("enter a city") 
    }
    
    
})

async function getWeather_info(city){
    const api_url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`
    const response = await fetch(api_url)

    if(!response.ok){throw new Error("city doesn't exist or it ism't in USA")}

    return await response.json()
}

function display_info(data){
    console.log(data)
    const {name: city, 
            main: {temp,humidity},
            weather: [{id, description}]
    } = data

    card.innerHTML = '';
    card.style.display = "block";

    card.innerHTML += `<h1 class="city">${city}</h1>
                       <p class="temperature">${(temp - 273.15).toFixed(1)}°C </p>
                       <p class="humidity">humidity: ${humidity}%</p>
                       <p class="description">${description}</p>
                       <p class="emoji">${weatherEmoji(id)}</p>`
}

function weatherEmoji(weather){
    switch(true){
        case (weather >= 200 && weather < 300):
            return "⛈️";
        case (weather >= 300 && weather < 400):
            return "💦";
        case (weather >= 500 && weather < 600):
            return "🌧️";
        case (weather >= 600 && weather < 700):
            return "❄️";
        case (weather >= 700 && weather < 800):
            return "🌏";
        case (weather === 800):
            return "☀️";
        case (weather >= 801 && weather < 810):
            return "☁️";
        default: 
            return "🤷‍♂️";
    }
}

function display_error(message){
    error.innerHTML = ''
    error.innerHTML += `<p> ${message} </p>`;
    error.classList.add("error")
    setTimeout(() => { error.innerHTML = '';error.classList.remove("error")}, 4000)
}