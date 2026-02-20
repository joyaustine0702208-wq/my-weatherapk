'use client';

import { Heart, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface FavoriteCitiesProps {
  favorites: string[];
  onSelectCity: (city: string) => void;
  onRemoveFavorite: (city: string) => void;
}

export default function FavoriteCities({
  favorites,
  onSelectCity,
  onRemoveFavorite,
}: FavoriteCitiesProps) {
  return (
    <Card className="p-8 backdrop-blur-sm bg-white/80 dark:bg-slate-800/80 border-0 shadow-lg rounded-xl mb-8">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <Heart className="w-6 h-6 text-red-500" />
        Favorite Cities
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {favorites.map((city) => (
          <Card
            key={city}
            className="p-4 bg-gradient-to-br from-pink-50 to-red-50 dark:from-slate-700 dark:to-slate-600 border-0 rounded-lg hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-center gap-3"
          >
            <div className="flex items-center gap-2 w-full">
              <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
              <h4 className="font-bold text-slate-900 dark:text-white truncate">{city}</h4>
            </div>
            <div className="flex gap-2 w-full">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onSelectCity(city)}
                className="flex-1 bg-white dark:bg-slate-800 border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700"
              >
                View
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onRemoveFavorite(city)}
                className="flex-1 bg-white dark:bg-slate-800 border-red-300 dark:border-red-600 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-slate-700"
              >
                Remove
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
