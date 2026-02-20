'use client';

import { useState, useEffect } from 'react';
import { Cloud, Loader } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface ForecastProps {
  city: string;
  isCelsius: boolean;
}

interface ForecastItem {
  dt: number;
  main: {
    temp: number;
  };
  weather: Array<{
    main: string;
    icon: string;
  }>;
}

export default function Forecast({ city, isCelsius }: ForecastProps) {
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchForecast = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=9c98c9c9d0e9d0e9d0e9d0e9d0e9d0e9&units=metric`
        );
        if (response.ok) {
          const data = await response.json();
          // Get every 8th item (daily forecast)
          setForecast(data.list.filter((_: any, index: number) => index % 8 === 0).slice(0, 5));
        }
      } catch (error) {
        console.error('Failed to fetch forecast:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [city]);

  const formatDate = (dt: number) => {
    const date = new Date(dt * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <Card className="p-8 backdrop-blur-sm bg-white/80 dark:bg-slate-800/80 border-0 shadow-lg rounded-xl">
        <div className="flex items-center justify-center gap-3">
          <Loader className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
          <span className="text-slate-600 dark:text-slate-400">Loading forecast...</span>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 backdrop-blur-sm bg-white/80 dark:bg-slate-800/80 border-0 shadow-lg rounded-xl">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <Cloud className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        5-Day Forecast
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecast.map((item) => {
          const temp = Math.round(
            isCelsius ? item.main.temp : (item.main.temp * 9/5) + 32
          );
          const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

          return (
            <Card
              key={item.dt}
              className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 border-0 rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-1 text-center"
            >
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">
                {formatDate(item.dt)}
              </p>
              <img
                src={iconUrl || "/placeholder.svg"}
                alt={item.weather[0].main}
                className="w-12 h-12 mx-auto mb-2"
              />
              <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                {temp}°
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 capitalize">
                {item.weather[0].main}
              </p>
            </Card>
          );
        })}
      </div>
    </Card>
  );
}
