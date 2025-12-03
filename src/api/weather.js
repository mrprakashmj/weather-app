const GEO_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

export async function searchCity(query) {
    const response = await fetch(
        `${GEO_API_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
    );
    if (!response.ok) throw new Error("Failed to fetch cities");
    const data = await response.json();
    return data.results || [];
}

export async function getWeather(lat, lon) {
    const response = await fetch(
        `${WEATHER_API_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum&timezone=auto`
    );
    if (!response.ok) throw new Error("Failed to fetch weather data");
    return await response.json();
}

export async function getCityFromCoords(lat, lon) {
    // Reverse geocoding is not directly supported by Open-Meteo Geocoding API in the same way, 
    // but we can use a different service or just display coords if needed.
    // Actually, BigDataCloud or similar free APIs exist, but let's stick to Open-Meteo ecosystem or browser API.
    // For now, we might just use the coordinates or ask the user to search if geolocation doesn't give a name.
    // However, we can use `https://api.bigdatacloud.net/data/reverse-geocode-client` which is free.

    try {
        const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
        );
        const data = await response.json();
        return {
            name: data.city || data.locality || "Current Location",
            country: data.countryName,
            latitude: lat,
            longitude: lon
        };
    } catch (e) {
        console.error("Reverse geocoding failed", e);
        return { name: "Current Location", latitude: lat, longitude: lon };
    }
}
