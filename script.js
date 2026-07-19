const apiKey = "a7479953db3c479ba06213710261807"

const SearchBTN = document.getElementById('searchBTN')

searchBTN.addEventListener("click", async function () {
    let city = document.getElementById("Searchinput").value;
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`

    let respond = await fetch(url);
    let data = await respond.json();
    let temp = data.current.temp_c;
    document.getElementById("tempdeg").innerHTML = temp;
    let cTitle = data.location.name
    document.getElementById("CityName").innerHTML = cTitle;
    let cDescription = data.current.condition.text
    document.getElementById("shortdesc").innerHTML = cDescription;
    if (cDescription == "Clear" || cDescription == "Sunny") {
        img.src = "./imgs/sun.png";
    } else if (cDescription == "Partly cloudy") {
        img.src = "./imgs/partly-cloudy.png";
    } else if (cDescription == "Cloudy") {
        img.src = "./imgs/cloudy.png";
    } else if (cDescription == "Overcast") {
        img.src = "./imgs/overcast.png";
    } else if (cDescription == "Mist") {
        img.src = "./imgs/Mist.png";
    } else if (cDescription == "Fog") {
        img.src = "./imgs/cloud.png";
    } else if (cDescription == "Light rain" || cDescription == "Patchy rain nearby") {
        img.src = "./imgs/light-rain.png";
    } else if (cDescription == "Heavy rain" || cDescription == "Moderate rain at times") {
        img.src = "./imgs/rain.png";
    } else if (cDescription == "Blizzard") {
        img.src = "./imgs/blizard.png";
    } else if (cDescription == "Smoky haze") {
        img.src = "./imgs/smoky.png";
    }else{
        img.src = "./imgs/error-404.png"
    }
})