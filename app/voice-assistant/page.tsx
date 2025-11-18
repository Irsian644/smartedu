'use client';

import { useState } from 'react';
import { Volume2, AlertCircle, AlertTriangle, Info, Navigation2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const voiceAlerts = [
  {
    icon: ShieldAlert,
    category: 'Safety Alert',
    text: 'Fasten your seatbelt',
    color: 'bg-green-500',
    textColor: 'text-green-700',
    bgLight: 'bg-green-50',
  },
  {
    icon: AlertTriangle,
    category: 'Road Condition',
    text: 'Slippery road ahead',
    color: 'bg-yellow-500',
    textColor: 'text-yellow-700',
    bgLight: 'bg-yellow-50',
  },
  {
    icon: AlertCircle,
    category: 'Traffic Alert',
    text: 'Red light ahead, slow down',
    color: 'bg-red-500',
    textColor: 'text-red-700',
    bgLight: 'bg-red-50',
  },
  {
    icon: Navigation2,
    category: 'Navigation',
    text: 'Turn right in 200 meters',
    color: 'bg-blue-500',
    textColor: 'text-blue-700',
    bgLight: 'bg-blue-50',
  },
  {
    icon: Info,
    category: 'Information',
    text: 'School zone ahead, reduce speed',
    color: 'bg-purple-500',
    textColor: 'text-purple-700',
    bgLight: 'bg-purple-50',
  },
  {
    icon: ShieldAlert,
    category: 'Speed Alert',
    text: 'You are exceeding speed limit',
    color: 'bg-orange-500',
    textColor: 'text-orange-700',
    bgLight: 'bg-orange-50',
  },
];

const voiceCommands = [
  { command: 'Start voice assistant', response: 'Voice assistant activated' },
  { command: 'What is my speed?', response: 'Your current speed is 50 km/h' },
  { command: 'Navigate to Tirana', response: 'Starting navigation to Tirana' },
  { command: 'Find nearest gas station', response: 'Gas station 2 km ahead on your right' },
  { command: 'Report accident', response: 'Emergency services have been notified' },
  { command: 'Weather conditions', response: 'Current weather: Clear skies, 22°C' },
];

export default function VoiceAssistantPage() {
  const [speaking, setSpeaking] = useState<string | null>(null);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      setSpeaking(text);

      utterance.onend = () => {
        setSpeaking(null);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Volume2 className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Voice Assistant</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Experience hands-free driving with our intelligent voice assistant.
              Get real-time alerts, navigation help, and safety warnings without taking
              your eyes off the road.
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Try Voice Alerts
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Click on any alert to hear how SmartDrive EDU communicates with you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {voiceAlerts.map((alert, index) => {
              const Icon = alert.icon;
              const isActive = speaking === alert.text;

              return (
                <Card
                  key={index}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    isActive ? 'ring-2 ring-green-500 shadow-xl' : ''
                  }`}
                  onClick={() => speakText(alert.text)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`${alert.color} p-3 rounded-xl`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-sm font-semibold ${alert.textColor}`}>
                            {alert.category}
                          </span>
                          {isActive && (
                            <Volume2 className="h-5 w-5 text-green-500 animate-pulse" />
                          )}
                        </div>
                        <p className="text-gray-900 font-medium mb-3">
                          {alert.text}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          disabled={isActive}
                        >
                          <Volume2 className="h-4 w-4 mr-2" />
                          {isActive ? 'Playing...' : 'Play Alert'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Voice Commands
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Control your driving experience with simple voice commands
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {voiceCommands.map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => speakText(item.response)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Volume2 className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 mb-1">
                        "{item.command}"
                      </p>
                      <p className="text-sm text-gray-600">
                        → {item.response}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            How Voice Assistant Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="font-semibold mb-2">Always Listening</h3>
              <p className="text-green-50 text-sm">
                Our AI monitors road conditions and your driving in real-time
              </p>
            </div>
            <div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="font-semibold mb-2">Smart Analysis</h3>
              <p className="text-green-50 text-sm">
                Detects potential hazards and safety issues instantly
              </p>
            </div>
            <div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="font-semibold mb-2">Clear Alerts</h3>
              <p className="text-green-50 text-sm">
                Provides timely voice warnings to keep you safe
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
