'use client';

import { Apple, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-green-50 via-white to-yellow-50 pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-gray-100 opacity-20" style={{
        backgroundImage: 'linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-green-100 text-green-700 text-sm font-semibold px-4 py-2 rounded-full">
                🚗 Drive Safer, Learn Smarter
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              SmartDrive <span className="text-green-500">EDU</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Albania's first voice-powered driving education platform. Learn road safety
              through interactive lessons, real-time alerts, and gamified experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg h-auto">
                <Apple className="mr-2 h-6 w-6" />
                Download on App Store
              </Button>
              <Button variant="outline" className="border-2 border-green-500 text-green-600 hover:bg-green-50 px-8 py-6 text-lg h-auto">
                <PlayCircle className="mr-2 h-6 w-6" />
                Get it on Google Play
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div>
                <div className="text-3xl font-bold text-green-500">15K+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-500">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-500">4.9★</div>
                <div className="text-sm text-gray-600">App Rating</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold">Voice Alert</span>
                    <span className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                  </div>
                  <p className="text-lg font-medium">🎤 "Fasten your seatbelt"</p>
                </div>

                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold">Road Warning</span>
                    <span className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
                  </div>
                  <p className="text-lg font-medium">⚠️ "Slippery road ahead"</p>
                </div>

                <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold">Safety Alert</span>
                    <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
                  </div>
                  <p className="text-lg font-medium">🚦 "Red light ahead"</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
            <div className="absolute -bottom-8 -left-4 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
