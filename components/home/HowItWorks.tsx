'use client';

import { Download, UserPlus, GraduationCap, Award } from 'lucide-react';

const steps = [
  {
    icon: Download,
    title: 'Download the App',
    description: 'Get SmartDrive EDU from App Store or Google Play in seconds.',
    step: '01',
  },
  {
    icon: UserPlus,
    title: 'Create Your Profile',
    description: 'Set up your account and customize your learning preferences.',
    step: '02',
  },
  {
    icon: GraduationCap,
    title: 'Start Learning',
    description: 'Access interactive lessons, quizzes, and real-time voice guidance.',
    step: '03',
  },
  {
    icon: Award,
    title: 'Pass Your Test',
    description: 'Complete your training and become a confident, safe driver.',
    step: '04',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started with SmartDrive EDU in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-green-300 to-green-200 -z-10" />
                )}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center h-full">
                  <div className="relative inline-block mb-6">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-full flex items-center justify-center">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
