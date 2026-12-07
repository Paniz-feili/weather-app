let tehranWeather = {
    temperature: 18,
    description: "آفتابی",
    image: "images/sunny.png",
    min: 12,
    max: 24,
    forecast: [
        { day: "شنبه", min: 10, max: 17, image: "images/thunderstorm.png" },
        { day: "یکشنبه", min: 11, max: 19, image: "images/rainy.png" },
        { day: "دوشنبه", min: 12, max: 20, image: "images/rainy.png" },
        { day: "سه شنبه", min: 13, max: 22, image: "images/cloudy.png" },
        { day: "چهارشنبه", min: 16, max: 26, image: "images/partly_cloudy.png" },
        { day: "پنجشنبه", min: 19, max: 30, image: "images/sunny.png" }
    ]
};

let shirazWeather = {
    temperature: 25,
    description: "نیمه ابری",
    image: "images/partly_cloudy.png",
    min: 18,
    max: 30,
    forecast: [
        { day: "شنبه", min: 20, max: 31, image: "images/sunny.png" },
        { day: "یکشنبه", min: 21, max: 32, image: "images/partly_cloudy.png" },
        { day: "دوشنبه", min: 18, max: 28, image: "images/cloudy.png" },
        { day: "سه شنبه", min: 16, max: 25, image: "images/rainy.png" },
        { day: "چهارشنبه", min: 22, max: 33, image: "images/partly_cloudy.png" },
        { day: "پنجشنبه", min: 24, max: 35, image: "images/sunny.png" }
    ]
};

let esfahanWeather = {
    temperature: 22,
    description: "ابری",
    image: "images/cloudy.png",
    min: 15,
    max: 27,
    forecast: [
        { day: "شنبه", min: 14, max: 23, image: "images/cloudy.png" },
        { day: "یکشنبه", min: 15, max: 25, image: "images/sunny.png" },
        { day: "دوشنبه", min: 16, max: 26, image: "images/partly_cloudy.png" },
        { day: "سه شنبه", min: 13, max: 21, image: "images/rainy.png" },
        { day: "چهارشنبه", min: 12, max: 20, image: "images/cloudy.png" },
        { day: "پنجشنبه", min: 17, max: 28, image: "images/sunny.png" }
    ]
};

let mashhadWeather = {
    temperature: 16,
    description: "بارانی",
    image: "images/rainy.png",
    min: 10,
    max: 22,
    forecast: [
        { day: "شنبه", min: 9, max: 18, image: "images/rainy.png" },
        { day: "یکشنبه", min: 10, max: 20, image: "images/cloudy.png" },
        { day: "دوشنبه", min: 11, max: 21, image: "images/partly_cloudy.png" },
        { day: "سه شنبه", min: 8, max: 17, image: "images/thunderstorm.png" },
        { day: "چهارشنبه", min: 12, max: 23, image: "images/sunny.png" },
        { day: "پنجشنبه", min: 13, max: 24, image: "images/partly_cloudy.png" }
    ]
};

let tabrizWeather = {
    temperature: 12,
    description: "نیمه ابری",
     image: "images/rainy.png",
    min: 7,
    max: 18,
    forecast: [
        { day: "شنبه", min: 5, max: 14, image: "images/cloudy.png" },
        { day: "یکشنبه", min: 6, max: 16, image: "images/rainy.png" },
        { day: "دوشنبه", min: 7, max: 17, image: "images/partly_cloudy.png" },
        { day: "سه شنبه", min: 4, max: 12, image: "images/thunderstorm.png" },
        { day: "چهارشنبه", min: 8, max: 19, image: "images/sunny.png" },
        { day: "پنجشنبه", min: 9, max: 20, image: "images/cloudy.png" }
    ]
};

function renderCurrent(weather) {
    document.querySelector(".temperature").textContent = weather.temperature;
    document.querySelector(".description").textContent = weather.description;
    document.querySelector(".min").textContent = weather.min;
    document.querySelector(".max").textContent = weather.max;
    document.querySelector(".weather-icon").src = weather.image;
}
let today = new Date();

document.querySelector(".date").textContent =
    today.toLocaleDateString("fa-IR", {
        weekday: "long",
        year: "numeric",
        day: "numeric",
        month: "long"
    });

let forecastContainer = document.querySelector(".forecast-container");

function renderForecast(forecast) {
    forecastContainer.innerHTML = "";

    for (let day of forecast) {
        let row = document.createElement("div");

        let text = document.createElement("p");
        text.textContent = `${day.day} - حداقل: ${day.min}° - حداکثر: ${day.max}°`;

        let image = document.createElement("img");
        image.src = day.image;
        image.width = 50;

        row.appendChild(text);
        row.appendChild(image);

        forecastContainer.appendChild(row);
    }
}

renderCurrent(tehranWeather);
renderForecast(tehranWeather.forecast);

let cityButton = document.querySelector(".city-button");
let cityList = document.querySelector(".city-list");
let cities = document.querySelectorAll(".city-list p");

cityButton.addEventListener("click", function() {
    if (cityList.style.display === "block") {
        cityList.style.display = "none";
    } else {
        cityList.style.display = "block";
    }
});

for (let city of cities) {
    city.addEventListener("click", function() {

        cityButton.textContent = city.textContent;
        cityList.style.display = "none";

        if (city.textContent === "تهران") {
            renderCurrent(tehranWeather);
            renderForecast(tehranWeather.forecast);

        } else if (city.textContent === "شیراز") {
            renderCurrent(shirazWeather);
            renderForecast(shirazWeather.forecast);

        } else if (city.textContent === "اصفهان") {
            renderCurrent(esfahanWeather);
            renderForecast(esfahanWeather.forecast);

        } else if (city.textContent === "مشهد") {
            renderCurrent(mashhadWeather);
            renderForecast(mashhadWeather.forecast);

        } else if (city.textContent === "تبریز") {
            renderCurrent(tabrizWeather);
            renderForecast(tabrizWeather.forecast);
        }
    });
}
















// function renderCurrent(weather) {

//     document.querySelector(".temperature").textContent = weather.temperature;

//     document.querySelector(".description").textContent = weather.description;

//     document.querySelector(".min").textContent = weather.min;

//     document.querySelector(".max").textContent = weather.max;

// }


// function renderForecast(forecast) {

//     let forecastList = document.querySelector(".forecast-list");

//     forecastList.innerHTML = "";

//     for (let item of forecast) {

//         let row = document.createElement("div");

//         row.className = "forecast-row";

//         row.innerHTML = `
//             <span>${item.day}</span>
//             <span>${item.icon}</span>
//             <span>${item.min}°</span>
//             <span>${item.max}°</span>
//         `;

//         forecastList.appendChild(row);

//     }

// }


// // گرفتن شهرها
// let cities = document.querySelectorAll(".city-list p");


// // کلیک روی شهرها
// for (let city of cities) {

//     city.addEventListener("click", function() {

//         if (city.textContent === "تهران") {

//             renderCurrent(tehranWeather);

//             renderForecast(tehranWeather.forecast);

//         }

//         else if (city.textContent === "شیراز") {

//             renderCurrent(shirazWeather);

//             renderForecast(shirazWeather.forecast);

//         }

//         document.querySelector(".city-list").style.display = "none";

//     });

// }


// // باز و بسته کردن لیست شهرها
// let cityButton = document.querySelector(".city-button");

// cityButton.addEventListener("click", function() {

//     let cityList = document.querySelector(".city-list");

//     if (cityList.style.display === "block") {

//         cityList.style.display = "none";

//     }

//     else {

//         cityList.style.display = "block";

//     }

// });


// // نمایش اولیه تهران
// renderCurrent(tehranWeather);

// renderForecast(tehranWeather.forecast);
