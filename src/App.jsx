import { useState, useEffect } from "react";
import { getWeather, getCityFromCoords } from "./api/weather";
import WeatherCard from "./components/WeatherCard";
import ForecastRow from "./components/ForecastRow";
import ForecastList from "./components/ForecastList";
import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";
import UnitToggle from "./components/UnitToggle";
import { Loader2, AlertTriangle } from "lucide-react";

function App() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState({ name: "Loading...", lat: null, lon: null });
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (lat, lon, name) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeather(lat, lon);
      setWeather(data);
      setLocation({ name, lat, lon });
      localStorage.setItem("lastLocation", JSON.stringify({ name, lat, lon }));
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (city) => {
    fetchWeather(city.latitude, city.longitude, city.name);
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const cityData = await getCityFromCoords(latitude, longitude);
            fetchWeather(latitude, longitude, cityData.name);
          } catch (e) {
            // Fallback if reverse geocoding fails
            fetchWeather(latitude, longitude, "Current Location");
          }
        },
        (err) => {
          setError("Location access denied. Please search for a city.");
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  useEffect(() => {
    const lastLocation = localStorage.getItem("lastLocation");
    if (lastLocation) {
      const { lat, lon, name } = JSON.parse(lastLocation);
      fetchWeather(lat, lon, name);
    } else {
      handleCurrentLocation();
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <SearchBar
              onLocationSelect={handleLocationSelect}
              onCurrentLocation={handleCurrentLocation}
            />
          </div>
          <div className="flex items-center gap-4">
            <UnitToggle unit={unit} onToggle={() => setUnit(unit === "C" ? "F" : "C")} />
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {error && (
            <div className="p-4 bg-destructive/10 text-destructive rounded-xl flex items-center gap-2 border border-destructive/20">
              <AlertTriangle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          )}

          {loading && !weather ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Loading weather data...</p>
            </div>
          ) : (
            weather && (
              <>
                <WeatherCard
                  data={weather}
                  unit={unit}
                  locationName={location.name}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <ForecastRow data={weather} unit={unit} />
                  <ForecastList data={weather} unit={unit} />
                </div>
              </>
            )
          )}
        </main>

        <footer className="text-center text-sm text-muted-foreground py-8">
          <p>Weather data provided by Open-Meteo</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
