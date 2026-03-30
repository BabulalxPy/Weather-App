//@ts-check
import "./styles.css";
import {weather_api} from "./api-fetch.js";
import {ui} from "./dom.js";

const getWeather  = async (searchplace) => {

    ui.clear();

    ui.loadingstate();

    const result = await weather_api(searchplace);

    ui.clear();

    if (!result.success) {
        //show error in ui dom.js
        ui.showError(result.type);
        return;
    }

     const weather = result.data.weatherObj;

    ui.displayWeather(
        weather.address,
        weather.temp,
        weather.feelslike,
        weather.conditions,
        weather.desc,
        weather.precip,
        weather.humidity,
        weather.wind,
        weather.visibility,
        weather.dew,
        weather.pressure,
        weather.sunrise,
        weather.sunset
    );
    ui.displayForecast(result.data?.nextdays);
};
ui.inputform(getWeather);

//displaying
//displaying
