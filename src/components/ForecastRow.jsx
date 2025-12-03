import { useRef } from "react";
import { motion } from "framer-motion";
import { getWeatherIcon } from "../lib/weather-codes";

export default function ForecastRow({ data, unit }) {
    const scrollRef = useRef(null);
    const hourly = data?.hourly;

    if (!hourly) return null;

    // Get next 24 hours starting from now
    const currentHour = new Date().setMinutes(0, 0, 0);
    const next24Hours = hourly.time
        .map((t, i) => ({
            time: t,
            index: i
        }))
        .filter(({ time }) => new Date(time).getTime() >= currentHour)
        .slice(0, 24);

    const hours = next24Hours.map(({ index }) => {
        return {
            time: new Date(hourly.time[index]).toLocaleTimeString([], { hour: "numeric", hour12: true }),
            temp: hourly.temperature_2m[index],
            code: hourly.weather_code[index],
            precip: hourly.precipitation_probability[index],
        };
    });

    const isMetric = unit === "C";

    return (
        <div className="w-full space-y-4">
            <h3 className="text-xl font-semibold px-1">Hourly Forecast</h3>
            <div
                ref={scrollRef}
                className="flex overflow-x-auto pb-4 gap-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
            >
                {hours.map((hour, i) => {
                    const Icon = getWeatherIcon(hour.code, 1); // Assume day icon for simplicity or calculate based on sunrise/set
                    const temp = isMetric ? hour.temp : (hour.temp * 9) / 5 + 32;

                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex-shrink-0 flex flex-col items-center justify-between p-4 bg-card border border-border rounded-2xl min-w-[80px] h-32 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                        >
                            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                                {hour.time}
                            </span>
                            <Icon className="w-8 h-8 text-primary" />
                            <span className="text-lg font-bold">
                                {Math.round(temp)}°
                            </span>
                            {hour.precip > 0 && (
                                <span className="text-[10px] text-blue-500 font-medium">
                                    {hour.precip}%
                                </span>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
