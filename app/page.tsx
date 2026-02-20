'use client';

import { useState, useEffect } from 'react';
import { Cloud, MapPin, Wind, Droplets, Eye, Gauge, Moon, Sun, Save, Trash2, Bell, Thermometer, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/weather/Header';
import SearchBar from '@/components/weather/SearchBar';
import CurrentWeather from '@/components/weather/CurrentWeather';
import WeatherDetails from '@/components/weather/WeatherDetails';
import Forecast from '@/components/weather/Forecast';
import FavoriteCities from '@/components/weather/FavoriteCities';
import WeatherAlerts from '@/components/weather/WeatherAlerts';
import Footer from '@/components/weather/Footer';

interface WeatherData {
  name: string;
  sys: { country: string };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: { speed: number };
  visibility: number;
  timezone: number;
  dt: number;
}

export default function Home() {
  const [city, setCity] = useState('London');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isCelsius, setIsCelsius] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const { toast } = useToast();

  // Load favorites from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('favoriteCities');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
    const isDark = localStorage.getItem('darkMode');
    if (isDark) {
      setDarkMode(JSON.parse(isDark));
    }
    const isCels = localStorage.getItem('isCelsius');
    if (isCels !== null) {
      setIsCelsius(JSON.parse(isCels));
    }
  }, []);

  // Apply dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Save unit preference
  useEffect(() => {
    localStorage.setItem('isCelsius', JSON.stringify(isCelsius));
  }, [isCelsius]);

  // Fetch weather on component mount
  useEffect(() => {
    fetchWeather(city);
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favoriteCities', JSON.stringify(favorites));
  }, [favorites]);

  // Fetch weather data
  const fetchWeather = async (searchCity: string) => {
    if (!searchCity.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    setShowAlert(false);

    try {
      const apiKey = '93401bd96f52d84c64d0464ef79f6d4e';
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity)}&appid=${apiKey}&units=metric`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'City not found. Please check the spelling and try again.');
      }

      const data = await response.json();
      
      setWeather(data);
      setCity(searchCity);
      setLastUpdated(new Date());

      // Check for weather alerts
      if (data.weather[0].main === 'Thunderstorm' || data.weather[0].main === 'Tornado') {
        setShowAlert(true);
        setAlertMessage(`⚠️ Severe Weather Alert: ${data.weather[0].main} detected in ${data.name}!`);
      }

      toast({
        title: 'Success',
        description: `Weather loaded for ${data.name}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather');
      setWeather(null);
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Failed to fetch weather data',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchCity: string) => {
    fetchWeather(searchCity);
  };

  const toggleFavorite = (cityName: string) => {
    if (favorites.includes(cityName)) {
      setFavorites(favorites.filter(c => c !== cityName));
      toast({
        title: 'Removed',
        description: `${cityName} removed from favorites`,
      });
    } else {
      setFavorites([...favorites, cityName]);
      toast({
        title: 'Added',
        description: `${cityName} added to favorites`,
      });
    }
  };

  const isFavorite = weather && favorites.includes(weather.name);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-blue-100 via-sky-50 to-cyan-100'}`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <Header darkMode={darkMode} onDarkModeToggle={setDarkMode} />

        {/* Controls */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} loading={loading} />

          {/* Settings */}
          <Card className="p-4 backdrop-blur-sm bg-white/80 dark:bg-slate-800/80 border-0 shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Thermometer className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium">Temperature Unit:</span>
                <Switch
                  checked={isCelsius}
                  onCheckedChange={setIsCelsius}
                  className="data-[state=checked]:bg-blue-600"
                />
                <span className="text-sm font-medium">{isCelsius ? '°C' : '°F'}</span>
              </div>
              {lastUpdated && (
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </div>
              )}
            </div>
          </Card>

          {/* Weather Alert */}
          {showAlert && (
            <WeatherAlerts message={alertMessage} onClose={() => setShowAlert(false)} />
          )}
        </div>

        {/* Error Message */}
        {error && (
          <Card className="p-4 mb-6 bg-red-100 dark:bg-red-900/30 border-red-300 dark:border-red-700 text-red-800 dark:text-red-200">
            {error}
          </Card>
        )}

        {/* Main Weather Display */}
        {weather && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Current Weather */}
            <CurrentWeather
              weather={weather}
              isCelsius={isCelsius}
              isFavorite={isFavorite}
              onToggleFavorite={() => toggleFavorite(weather.name)}
            />

            {/* Weather Details */}
            <WeatherDetails weather={weather} isCelsius={isCelsius} />
          </div>
        )}

        {/* Favorite Cities */}
        {favorites.length > 0 && (
          <FavoriteCities
            favorites={favorites}
            onSelectCity={handleSearch}
            onRemoveFavorite={(cityName) => toggleFavorite(cityName)}
          />
        )}

        {/* Forecast */}
        {weather && (
          <Forecast city={weather.name} isCelsius={isCelsius} />
        )}

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
