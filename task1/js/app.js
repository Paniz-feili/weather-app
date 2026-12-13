
let cities = [
    {
        name: "تهران",
        latitude: 35.7219,
        longitude: 51.3347
    },
    {
        name: "شیراز",
        latitude: 29.5918,
        longitude: 52.5837
    },
    {
        name: "اصفهان",
        latitude: 32.6539,
        longitude: 51.6660
    },
    {
        name: "مشهد",
        latitude: 36.2972,
        longitude: 59.6067
    },
    {
        name: "تبریز",
        latitude: 38.0792,
        longitude: 46.2887
    }
];

let cityButton = document.querySelector(".city-button");
let selectedCityName = document.querySelector(".selected-city");
let cityList = document.querySelector(".city-list");
let citySearch = document.querySelector(".city-search");
let cityOptions = document.querySelector(".city-options");
let noResults = document.querySelector(".no-results");
let overlay = document.querySelector(".overlay");
let forecastContainer = document.querySelector(".forecast-container");

let today = new Date();

document.querySelector(".date").textContent =
    today.toLocaleDateString("fa-IR", {
        weekday: "long",
        year: "numeric",
        day: "numeric",
        month: "long"
    });

function renderCurrent(weather) {
    document.querySelector(".temperature").textContent = weather.temperature;
    document.querySelector(".description").textContent = weather.description;
    document.querySelector(".min").textContent = weather.min;
    document.querySelector(".max").textContent = weather.max;
    document.querySelector(".weather-icon").src = weather.image;
}

function renderForecast(forecast) {
    forecastContainer.innerHTML = "";

    for (let day of forecast) {
        let row = document.createElement("div");

        let dayName = document.createElement("p");
        dayName.className = "day-name";
        dayName.textContent = day.day;

        let image = document.createElement("img");
        image.src = day.image;
        image.alt = "وضعیت آب و هوا";

        let maxTemp = document.createElement("p");
        maxTemp.className = "max-temp";
        maxTemp.textContent = `${day.max}° حداکثر`;

        let minTemp = document.createElement("p");
        minTemp.className = "min-temp";
        minTemp.textContent = `${day.min}° حداقل`;

        row.appendChild(dayName);
        row.appendChild(image);
        row.appendChild(maxTemp);
        row.appendChild(minTemp);

        forecastContainer.appendChild(row);
    }
}

function renderCityOptions(cityArray) {
    cityOptions.innerHTML = "";
    noResults.style.display = "none";

    if (cityArray.length === 0) {
        noResults.style.display = "block";
        return;
    }

    for (let city of cityArray) {
        let option = document.createElement("p");
        option.textContent = city.name;

        if (city.name === selectedCityName.textContent) {
            option.classList.add("selected");
        }

        cityOptions.appendChild(option);
    }
}

function openCityList() {
    cityList.style.display = "block";
    overlay.style.display = "block";

    citySearch.value = "";

    renderCityOptions(cities);

    citySearch.focus();
}

function closeCityList() {
    cityList.style.display = "none";
    overlay.style.display = "none";
}

function selectCity(cityName) {
    let selectedCity = cities.find(function(city) {
        return city.name === cityName;
    });

    if (!selectedCity) {
        return;
    }

    selectedCityName.textContent = selectedCity.name;

    closeCityList();

    getWeather(selectedCity);
}

cityButton.addEventListener("click", function() {
    if (cityList.style.display === "block") {
        closeCityList();
    } else {
        openCityList();
    }
});

citySearch.addEventListener("input", function() {
    let searchValue = citySearch.value.trim();

    let filteredCities = cities.filter(function(city) {
        return city.name.includes(searchValue);
    });

    renderCityOptions(filteredCities);
});

cityOptions.addEventListener("click", function(event) {
    if (event.target.tagName !== "P") {
        return;
    }

    selectCity(event.target.textContent);
});

overlay.addEventListener("click", function() {
    closeCityList();
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeCityList();
    }
});

let defaultCity = cities.find(function(city) {
    return city.name === "تهران";
});

renderCityOptions(cities);
function showLoading() {
    document.querySelector(".description").textContent = "در حال دریافت اطلاعات...";
    document.querySelector(".temperature").textContent = "--";
    document.querySelector(".min").textContent = "--";
    document.querySelector(".max").textContent = "--";
    forecastContainer.innerHTML = "";
}

function getWeatherInfo(code) {
    let description = "";
    let image = "";

    if (code === 0) {
        description = "آفتابی";
        image = "images/sunny.png";
    }

    if (code === 1) {
        description = "عمدتاً صاف";
        image = "images/sunny.png";
    }

    if (code === 2) {
        description = "نیمه ابری";
        image = "images/partly_cloudy.png";
    }

    if (code === 3) {
        description = "ابری";
        image = "images/cloudy.png";
    }

    if (code === 45 || code === 48) {
        description = "مه";
        image = "images/cloudy.png";
    }

    if (code === 51 || code === 53 || code === 55) {
        description = "نم نم باران";
        image = "images/rainy.png";
    
    }
    if (code === 56 || code === 57) {
    description = "باران یخ‌زده";
    image = "images/rainy.png";
}

if (code === 66 || code === 67) {
    description = "باران یخ‌زده";
    image = "images/rainy.png";
}

if (code === 77) {
    description = "دانه‌های برف";
    image = "images/snowy.png";
}

if (code === 85 || code === 86) {
    description = "رگبار برف";
    image = "images/snowy.png";
}

    if (code === 61 || code === 63 || code === 65) {
        description = "بارانی";
        image = "images/rainy.png";
    }

    if (code === 71 || code === 73 || code === 75) {
        description = "برفی";
        image = "images/snowy.png";
    }

    if (code === 80 || code === 81 || code === 82) {
        description = "رگبار باران";
        image = "images/rainy.png";
    }

    if (code === 95 || code === 96 || code === 99) {
        description = "رعد و برق";
        image = "images/thunderstorm.png";
    }

    return {
        description: description,
        image: image
    };
}

async function getWeather(city) {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=auto&forecast_days=7`;

    showLoading();

    try {
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("خطا در دریافت اطلاعات");
        }

        let data = await response.json();

        let currentWeather = getWeatherInfo(data.current.weather_code);

        let forecast = [];

        for (let i = 1; i < 7; i++) {
            let dayWeather = getWeatherInfo(data.daily.weather_code[i]);

            let item = {
                day: data.daily.time[i],
                min: data.daily.temperature_2m_min[i],
                max: data.daily.temperature_2m_max[i],
                image: dayWeather.image
            };

            forecast.push(item);
        }

        let weather = {
            temperature: data.current.temperature_2m,
            description: currentWeather.description,
            min: data.daily.temperature_2m_min[0],
            max: data.daily.temperature_2m_max[0],
            image: currentWeather.image
        };

        renderCurrent(weather);
        renderForecast(forecast);

    } catch (error) {
        document.querySelector(".description").textContent = "دریافت اطلاعات ناموفق بود!";
    }
}

getWeather(defaultCity);