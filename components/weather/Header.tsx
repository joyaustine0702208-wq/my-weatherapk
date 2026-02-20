'use client';

import { Cloud, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  darkMode: boolean;
  onDarkModeToggle: (value: boolean) => void;
}

export default function Header({ darkMode, onDarkModeToggle }: HeaderProps) {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg shadow-lg">
            <Cloud className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              TECHNOVA Weather
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">Real-time weather forecasts</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => onDarkModeToggle(!darkMode)}
          className="rounded-full"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-500" />
          ) : (
            <Moon className="w-5 h-5 text-slate-900" />
          )}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-400">
        <div>
          <span className="font-semibold text-blue-600 dark:text-blue-400">Developer:</span> Joy Augustine
        </div>
        <div>
          <span className="font-semibold text-blue-600 dark:text-blue-400">Company:</span> TECHNOVA
        </div>
        <div>
          <span className="font-semibold text-blue-600 dark:text-blue-400">Email:</span> technova316@gmail.com
        </div>
      </div>
    </header>
  );
}
