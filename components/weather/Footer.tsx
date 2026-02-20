'use client';

import { Cloud, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-12 py-8 border-t border-slate-200 dark:border-slate-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg">
              <Cloud className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">TECHNOVA Weather</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Real-time weather information powered by OpenWeatherMap API
          </p>
        </div>

        {/* Developer Info */}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Developer</h4>
          <div className="space-y-2 text-sm">
            <p className="text-slate-600 dark:text-slate-400">
              <span className="font-semibold">Name:</span> Joy Augustine
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              <span className="font-semibold">Company:</span> TECHNOVA
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              <span className="font-semibold">Specialization:</span> Web Development & AI
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Contact</h4>
          <div className="space-y-3">
            <a
              href="mailto:technova316@gmail.com"
              className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
              technova316@gmail.com
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
              © 2024 TECHNOVA. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">100+</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Countries</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">Real-time</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Updates</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">Accurate</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Forecasts</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">24/7</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Available</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
