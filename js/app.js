let weather = {
    temperature: 14,
    description: "باران ملایم",
    min: 9,
    max: 21
};
function renderCurrent(weather){
  

document.querySelector(".max").textContent = weather.max;
document.querySelector(".min").textContent = weather.min;
document.querySelector(".description").textContent = weather.description;
document.querySelector(".temperature").textContent = weather.temperature;
}

renderCurrent(weather);
