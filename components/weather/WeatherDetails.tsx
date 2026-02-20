'use client';

import { Wind, Droplets, Eye, Gauge } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface WeatherDetailsProps {
  weather: any;
  isCelsius: boolean;
}

export default function WeatherDetails({ weather, isCelsius }: WeatherDetailsProps) {
  const windSpeed = weather.wind.speed;
  const visibility = (weather.visibility / 1000).toFixed(2);
  const windSpeedKmh = (windSpeed * 3.6).toFixed(1);
  const windSpeedMph = (windSpeed * 2.237).toFixed(1);

  const detailsItems = [
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${windSpeedKmh} km/h (${windSpeedMph} mph)`,
      color: 'text-cyan-600 dark:text-cyan-400',
      bgColor: 'bg-cyan-100 dark:bg-cyan-900/30',
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${weather.main.humidity}%`,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${visibility} km`,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${weather.main.pressure} hPa`,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    },
  ];

  return (
    <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
      {detailsItems.map((item) => {
        const Icon = item.icon;
        return (
          <Card
            key={item.label}
            className="p-6 backdrop-blur-sm bg-white/80 dark:bg-slate-800/80 border-0 shadow-lg rounded-xl hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${item.bgColor}`}>
                <Icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  {item.label}
                </p>
                <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {item.value}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
