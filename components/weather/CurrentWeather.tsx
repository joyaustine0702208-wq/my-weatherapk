'use client';

import { Save, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface CurrentWeatherProps {
  weather: any;
  isCelsius: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function CurrentWeather({
  weather,
  isCelsius,
  isFavorite,
  onToggleFavorite,
}: CurrentWeatherProps) {
  const temp = Math.round(isCelsius ? weather.main.temp : (weather.main.temp * 9/5) + 32);
  const feelsLike = Math.round(isCelsius ? weather.main.feels_like : (weather.main.feels_like * 9/5) + 32);
  const iconCode = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <Card className="lg:col-span-2 p-8 backdrop-blur-sm bg-gradient-to-br from-white/90 via-sky-50/90 to-blue-50/90 dark:from-slate-800/90 dark:via-slate-700/90 dark:to-slate-800/90 border-0 shadow-xl rounded-2xl overflow-hidden">
      <div className="relative">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 to-cyan-200/20 dark:from-blue-500/10 dark:to-cyan-500/10 rounded-xl blur-2xl" />
        
        <div className="relative z-10">
          {/* Header with location and favorite button */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
                {weather.name}
                <span className="text-xl ml-2 text-slate-600 dark:text-slate-400">
                  {weather.sys.country}
                </span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 capitalize">
                {weather.weather[0].description}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleFavorite}
              className="text-2xl transition-transform duration-200 hover:scale-110"
            >
              <Heart
                className={`w-7 h-7 ${
                  isFavorite
                    ? 'fill-red-500 text-red-500'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              />
            </Button>
          </div>

          {/* Temperature Display */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <img
                src={iconUrl || "/placeholder.svg"}
                alt={weather.weather[0].main}
                className="w-32 h-32 drop-shadow-lg"
              />
              <div>
                <div className="text-7xl font-bold text-blue-600 dark:text-cyan-400">
                  {temp}°
                </div>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Feels like {feelsLike}°
                </p>
              </div>
            </div>

            {/* Main Weather Info */}
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {weather.weather[0].main}
              </div>
              <div className="space-y-2 text-sm">
                <div className="text-slate-600 dark:text-slate-400">
                  Humidity: <span className="font-semibold text-slate-900 dark:text-white">{weather.main.humidity}%</span>
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  Pressure: <span className="font-semibold text-slate-900 dark:text-white">{weather.main.pressure} hPa</span>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <Button
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg transition-all duration-200"
            onClick={onToggleFavorite}
          >
            <Save className="w-4 h-4 mr-2" />
            {isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
