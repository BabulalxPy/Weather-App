import gif from "./imagesandgifs/giphy.gif"

export const ui = (() => {

    const container = document.querySelector(".container");

    const searchBox = document.createElement("div");
    searchBox.classList.add("searchBox");

    const contentbox = document.createElement("div");
    contentbox.classList.add("contentbox");

    container.appendChild(searchBox);
    container.appendChild(contentbox);

    const inputform =  (searchPlace) => {

        const searchBar = document.createElement("input");
        searchBar.classList.add("searchbar");
        searchBar.placeholder = "Place";

        const search_btn = document.createElement("button");
        search_btn.classList.add("search_btn");
        search_btn.textContent = "Search";

        search_btn.addEventListener("click", () => {
            searchPlace(searchBar.value);
            //displayWeather(place, temp, condition, desc, feelslike, precip, humidity, wind, visibility, dew, pressure, sunrise, sunset);
        });
        searchBox.appendChild(searchBar);
        searchBox.appendChild(search_btn);
    };

    const loadingstate = () => {
        //contentbox.innerHTML = "";
        const loadingbox = document.createElement("img");
        loadingbox.classList.add("loadingbox");
        loadingbox.src = gif;
        loadingbox.width = 300;
        contentbox.appendChild(loadingbox);
    };

    const displayWeather = (place, temp, feelslike, condition, desc, precip, humidity, wind, visibility, dew, pressure, sunrise, sunset) => {
        //contentbox.innerHTML = "";
        const place_disp = document.createElement("div");
        place_disp.classList.add("place_disp");
        place_disp.textContent = place;

        const tempbox = document.createElement("div");
        tempbox.classList.add("tempbox");

        const temp_disp = document.createElement("div");
        temp_disp.classList.add("temp_disp");
        temp_disp.textContent = temp + " °F";

        const feelslike_disp = document.createElement("div");
        feelslike_disp.classList.add("feelslike_disp");
        feelslike_disp.textContent = "Feel like " + feelslike + " °F";

        const condition_disp = document.createElement("div");
        condition_disp.classList.add("condition_disp");
        condition_disp.textContent = condition;

        const desc_disp = document.createElement("div");
        desc_disp.classList.add("desc_disp");
        desc_disp.textContent = desc;

        const WeatherDataBox1 = document.createElement("div");
        WeatherDataBox1.classList.add("weatherbox");

        const precip_disp = document.createElement("div");
        precip_disp.classList.add("precip_disp");
        precip_disp.textContent = "Precipitation: " + precip + " mm";

        const humidity_disp = document.createElement("div");
        humidity_disp.classList.add("humdidity_disp");
        humidity_disp.textContent = "Humidity: " + humidity + " %";

        const wind_disp = document.createElement("div");
        wind_disp.classList.add("wind_disp");
        wind_disp.textContent = "Wind: " + wind + " km/h";

        const WeatherDataBox2 = document.createElement("div");
        WeatherDataBox2.classList.add("weatherbox");

        const visibility_disp = document.createElement("div");
        visibility_disp.classList.add("visibility_disp");
        visibility_disp.textContent = "Visibility: " + visibility;

        const dew_disp = document.createElement("div");
        dew_disp.classList.add("dew_disp");
        dew_disp.textContent = "Dew: " + dew + " %"

        const pressure_disp = document.createElement("div");
        pressure_disp.classList.add("pressure_disp");
        pressure_disp.textContent = "Pressure: " + pressure;

        const WeatherDataBox3 = document.createElement("div");
        WeatherDataBox3.classList.add("weatherbox");

        const sunrise_disp = document.createElement("div");
        sunrise_disp.classList.add("sunrise_disp");
        sunrise_disp.textContent = "Sunrise: " + sunrise;

        const sunset_disp = document.createElement("div");
        sunset_disp.classList.add("sunset_disp");
        sunset_disp.textContent = "Sunset: " + sunset;

        contentbox.appendChild(place_disp);
        tempbox.appendChild(temp_disp);
        tempbox.appendChild(feelslike_disp);
        contentbox.appendChild(tempbox);
        contentbox.appendChild(condition_disp);
        contentbox.appendChild(desc_disp);
        WeatherDataBox1.appendChild(precip_disp);
        WeatherDataBox1.appendChild(humidity_disp);
        WeatherDataBox1.appendChild(wind_disp);
        contentbox.appendChild(WeatherDataBox1);
        WeatherDataBox2.appendChild(visibility_disp);
        WeatherDataBox2.appendChild(dew_disp);
        WeatherDataBox2.appendChild(pressure_disp);
        contentbox.appendChild(WeatherDataBox2);
        WeatherDataBox3.appendChild(sunrise_disp);
        WeatherDataBox3.appendChild(sunset_disp);
        contentbox.appendChild(WeatherDataBox3);
    };

    const displayForecast = (nextdays) => {
        const forecastBox = document.createElement("div");
        forecastBox.classList.add("forecastBox");

        nextdays.forEach((day) => {
            const dayCard = document.createElement("div");
            dayCard.classList.add("dayCard");

            const date = document.createElement("div");
            date.classList.add("date");
            date.textContent = day.date;

            const temp = document.createElement("div");
            temp.classList.add("temp");
            temp.textContent = `${day.tempmax}° / ${day.tempmin}°`;

            const condition = document.createElement("div");
            condition.classList.add("condition");
            condition.textContent = day.condition;

            const precip = document.createElement("div");
            precip.classList.add("precip");
            precip.textContent = `Rain: ${day.precipprob}%`;

            dayCard.appendChild(date);
            dayCard.appendChild(temp);
            dayCard.appendChild(condition);
            dayCard.appendChild(precip);

            forecastBox.appendChild(dayCard);
        });

        contentbox.appendChild(forecastBox);
    };

    const clear = () => {
        contentbox.innerHTML = "";
    };

    const showError = (type) => {
        const msg = document.createElement("div");

        if (type === "Invalid_city") {
            msg.textContent = "Enter correct place name";
        } else if (type === "network_error") {
            msg.textContent = "Check your internet connection";
        } else {
            msg.textContent = "Server issue, try again later";
        }

        contentbox.appendChild(msg);
    };

    return { inputform, displayWeather, displayForecast, loadingstate, clear, showError };
})();
