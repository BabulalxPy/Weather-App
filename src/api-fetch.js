//@ts-check
export const weather_api = async (place) => {
    const apilink = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
    const key = "?key=PTPYAPQJA67BJ5LEE3WZPWWJZ";
    const url = apilink + place + key;

    try {
        const response = await fetch(url);
        const weatherData = await response.json();

        const weatherObj = {
            address: weatherData.resolvedAddress,
            temp: weatherData.currentConditions.temp,
            conditions: weatherData.currentConditions.conditions,
            desc: weatherData.description,
            precip: weatherData.currentConditions.precip,
            humidity: weatherData.currentConditions.humidity,
            feelslike: weatherData.currentConditions.feelslike,
            wind: weatherData.currentConditions.windspeed,
            dew: weatherData.currentConditions.dew,
            sunrise: weatherData.currentConditions.sunrise,
            sunset: weatherData.currentConditions.sunset,
            visibility: weatherData.currentConditions.visibility,
            pressure: weatherData.currentConditions.pressure
        };

        //console.log(weatherObj);

        let nextdays = [];
    
        for (let i = 1; i < 8; i++) {
            const nextdaysObj = {
                date: weatherData.days[i].datetime,
                tempmax: weatherData.days[i].tempmax,
                tempmin: weatherData.days[i].tempmin,
                condition: weatherData.days[i].conditions,
                desc: weatherData.days[i].description,
                precipprob: weatherData.days[i].precipprob,
            }
            nextdays.push(nextdaysObj);
            //console.log(nextdaysObj);
        };

        return { weatherObj, nextdays };

    } catch {
        console.log("LOL DUD");
    }
};

