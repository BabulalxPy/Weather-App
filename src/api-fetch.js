//@ts-check
export const weather_api = async (place) => {
    const apilink = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
    const key = "?key=PTPYAPQJA67BJ5LEE3WZPWWJZ";
    const url = apilink + place + key;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            return { success: false, type: "server_error" };
        }

        const weatherData = await response.json();

        if (!weatherData.currentConditions) {
            return { success: false, type: "Invalid_city" };
        }
        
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
            const day = weatherData.days[i];
            if (!day) break;

            nextdays.push({
                date: day.datetime,
                tempmax: day.tempmax,
                tempmin: day.tempmin,
                condition: day.conditions,
                desc: day.description,
                precipprob: day.precipprob,
            });
        }

        return {
            success: true,
            data: { weatherObj, nextdays }
         };

    } catch (error) {
        console.log("LOL DUD");
        return { success: false, type: "network_error" };
    }
};

