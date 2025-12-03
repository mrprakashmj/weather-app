import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import { getWeatherIcon, getWeatherDescription } from "../lib/weather-codes";

export default function WeatherCard({ data, unit, locationName }) {
    if (!data) return null;

    const current = data.current;
    const daily = data.daily;
    const isMetric = unit === "C";

    const temp = isMetric ? current.temperature_2m : (current.temperature_2m * 9) / 5 + 32;
    const feelsLike = isMetric
        ? current.apparent_temperature
        : (current.apparent_temperature * 9) / 5 + 32;
    const minTemp = isMetric
        ? daily.temperature_2m_min[0]
        : (daily.temperature_2m_min[0] * 9) / 5 + 32;
    const maxTemp = isMetric
        ? daily.temperature_2m_max[0]
        : (daily.temperature_2m_max[0] * 9) / 5 + 32;

    const Icon = getWeatherIcon(current.weather_code, current.is_day);
    const description = getWeatherDescription(current.weather_code);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-sm relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-8">
                <div className="text-center sm:text-left space-y-2">
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                        {locationName}
                    </h2>
                    <p className="text-lg text-muted-foreground capitalize">{description}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">
                        <div className="flex flex-col">
                            <span className="text-6xl sm:text-7xl font-bold tracking-tighter text-foreground">
                                {Math.round(temp)}°
                            </span>
                            <span className="text-sm text-muted-foreground">
                                Feels like {Math.round(feelsLike)}°
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <Icon className="w-32 h-32 text-primary drop-shadow-lg" strokeWidth={1.5} />
                </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border/50">
                <div className="flex flex-col items-center justify-center p-3 bg-background/40 rounded-2xl backdrop-blur-sm">
                    <Wind className="w-5 h-5 text-primary mb-1" />
                    <span className="text-sm font-medium">{current.wind_speed_10m} km/h</span>
                    <span className="text-xs text-muted-foreground">Wind</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 bg-background/40 rounded-2xl backdrop-blur-sm">
                    <Droplets className="w-5 h-5 text-primary mb-1" />
                    <span className="text-sm font-medium">{current.relative_humidity_2m}%</span>
                    <span className="text-xs text-muted-foreground">Humidity</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 bg-background/40 rounded-2xl backdrop-blur-sm">
                    <div className="flex items-center gap-1">
                        <ArrowUp className="w-3 h-3 text-red-500" />
                        <span className="text-sm font-medium">{Math.round(maxTemp)}°</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <ArrowDown className="w-3 h-3 text-blue-500" />
                        <span className="text-sm font-medium">{Math.round(minTemp)}°</span>
                    </div>
                    <span className="text-xs text-muted-foreground mt-1">Min/Max</span>
                </div>
            </div>
        </motion.div>
    );
}
