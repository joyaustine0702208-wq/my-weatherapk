'use client';

import { AlertTriangle, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface WeatherAlertsProps {
  message: string;
  onClose: () => void;
}

export default function WeatherAlerts({ message, onClose }: WeatherAlertsProps) {
  return (
    <Card className="p-4 bg-gradient-to-r from-red-100 to-orange-100 dark:from-red-900/40 dark:to-orange-900/40 border-2 border-red-400 dark:border-red-700 rounded-xl shadow-lg animate-pulse">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 animate-bounce" />
          </div>
          <p className="font-semibold text-red-800 dark:text-red-200">{message}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/60"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>
    </Card>
  );
}
