'use client';

import Link from 'next/link';
import { Mic, GraduationCap, Baby, Shield, Gamepad2, Bell } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Mic,
    title: 'Voice Assistant',
    description: 'Real-time voice alerts for road conditions, traffic signs, and safety reminders.',
    color: 'text-green-500',
    bg: 'bg-green-50',
    href: '/voice-assistant',
  },
  {
    icon: GraduationCap,
    title: 'Driving School',
    description: 'Interactive theory tests, practice quizzes, and gamified learning experiences.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    href: '/driving-school',
  },
  {
    icon: Baby,
    title: 'Kids Education',
    description: 'Fun games teaching children traffic rules, pedestrian safety, and road awareness.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
    href: '/kids-education',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Advanced AI-powered safety features that help prevent accidents on Albanian roads.',
    color: 'text-red-500',
    bg: 'bg-red-50',
    href: '/features',
  },
  {
    icon: Gamepad2,
    title: 'Gamified Learning',
    description: 'Earn points, unlock achievements, and compete with friends while learning.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    href: '/features',
  },
  {
    icon: Bell,
    title: 'Smart Reminders',
    description: 'Notifications for lessons, exams, license renewal, and vehicle maintenance.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    href: '/features',
  },
];

export default function FeatureHighlights() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Drive Safely
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            SmartDrive EDU combines cutting-edge voice technology with comprehensive
            driving education to create Albania's most advanced road safety platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} href={feature.href}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 hover:border-green-200">
                  <CardContent className="p-8">
                    <div className={`${feature.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
