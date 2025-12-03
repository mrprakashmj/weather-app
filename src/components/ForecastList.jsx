import { motion } from "framer-motion";
import { getWeatherIcon } from "../lib/weather-codes";

export default function ForecastList({ data, unit }) {
    const daily = data?.daily;
    if (!daily) return null;

    const days = daily.time.map((time, index) => {
        return {
            date: new Date(time).toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }),
            min: daily.temperature_2m_min[index],
            max: daily.temperature_2m_max[index],
            code: daily.weather_code[index],
            precip: daily.precipitation_sum[index],
        };
    });

    const isMetric = unit === "C";

    return (
        <div className="w-full space-y-4">
            <h3 className="text-xl font-semibold px-1">7-Day Forecast</h3>
            <div className="grid gap-3">
                {days.map((day, i) => {
                    const Icon = getWeatherIcon(day.code, 1);
                    const min = isMetric ? day.min : (day.min * 9) / 5 + 32;
                    const max = isMetric ? day.max : (day.max * 9) / 5 + 32;

                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center justify-between p-4 bg-card border border-border rounded-2xl shadow-sm hover:bg-accent/50 transition-colors"
                        >
                            <span className="w-24 font-medium text-sm sm:text-base">{i === 0 ? "Today" : day.date.split(',')[0]}</span>

                            <div className="flex items-center gap-3 flex-1 justify-center">
                                <Icon className="w-6 h-6 text-primary" />
                                {day.precip > 0 && (
                                    <span className="text-xs text-blue-500 font-medium hidden sm:inline-block">
                                        {day.precip}mm
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-4 w-32 justify-end">
                                <span className="text-muted-foreground text-sm">{Math.round(min)}°</span>
                                <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden relative">
                                    <div
                                        className="absolute top-0 bottom-0 bg-gradient-to-r from-blue-400 to-red-400 opacity-70"
                                        style={{
                                            left: '0%',
                                            right: '0%'
                                            // In a real app, calculate width based on weekly range
                                        }}
                                    />
                                </div>
                                <span className="font-bold text-sm">{Math.round(max)}°</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
