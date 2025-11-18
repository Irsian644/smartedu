import { Shield, Mic, Gamepad2, Bell, Brain, Zap, Users, Award, TrendingUp, Clock, MessageSquare, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const mainFeatures = [
  {
    icon: Mic,
    title: 'Voice Technology',
    description: 'Real-time voice alerts and commands for hands-free, safer driving experience',
    benefits: ['Hands-free operation', 'Natural language processing', 'Multi-language support'],
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    icon: Brain,
    title: 'AI-Powered Learning',
    description: 'Adaptive learning system that adjusts to your pace and style',
    benefits: ['Personalized lessons', 'Smart recommendations', 'Progress analytics'],
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Gamepad2,
    title: 'Gamified Experience',
    description: 'Learn through fun, interactive games and challenges',
    benefits: ['Points and rewards', 'Leaderboards', 'Achievement badges'],
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Advanced safety features designed to prevent accidents',
    benefits: ['Real-time hazard detection', 'Emergency alerts', 'Safety score tracking'],
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Never miss important reminders and updates',
    benefits: ['Lesson reminders', 'Exam notifications', 'License renewal alerts'],
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Connect with other learners and share experiences',
    benefits: ['Discussion forums', 'Study groups', 'Expert advice'],
    color: 'text-pink-500',
    bg: 'bg-pink-50',
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: '98% Success Rate',
    description: 'Students using SmartDrive EDU have a significantly higher pass rate',
  },
  {
    icon: Clock,
    title: 'Learn Faster',
    description: 'Reduce learning time by 40% with our efficient, focused approach',
  },
  {
    icon: Award,
    title: 'Certified Content',
    description: 'All materials approved by Albanian driving authorities',
  },
  {
    icon: Globe,
    title: 'Albanian Focused',
    description: 'Tailored specifically for Albanian roads, signs, and regulations',
  },
];

export default function FeaturesPage() {
  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-green-500 to-blue-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Zap className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Powerful Features</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover all the innovative features that make SmartDrive EDU
              the most advanced driving education platform in Albania
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-green-200">
                  <CardContent className="p-8">
                    <div className={`${feature.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose SmartDrive EDU?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The numbers speak for themselves
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">
              Reduces Accidents by Design
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
              SmartDrive EDU combines cutting-edge voice technology with comprehensive
              education to create safer drivers and reduce road accidents in Albania.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold mb-2">60%</div>
                <p className="text-green-100">Reduction in minor incidents</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">15K+</div>
                <p className="text-green-100">Active users daily</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">4.9★</div>
                <p className="text-green-100">Average app rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Innovative Technology Stack
            </h2>
            <p className="text-xl text-gray-600">
              Built with the latest technology for the best experience
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Voice AI', icon: '🎤', desc: 'Advanced speech recognition' },
              { name: 'Machine Learning', icon: '🤖', desc: 'Adaptive algorithms' },
              { name: 'Real-time GPS', icon: '📍', desc: 'Location-based alerts' },
              { name: 'Cloud Sync', icon: '☁️', desc: 'Cross-device progress' },
              { name: 'Offline Mode', icon: '📱', desc: 'Learn without internet' },
              { name: 'Analytics', icon: '📊', desc: 'Detailed insights' },
              { name: 'Secure', icon: '🔒', desc: 'Data encryption' },
              { name: 'Updates', icon: '🔄', desc: 'Regular improvements' },
            ].map((tech, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{tech.icon}</div>
                  <h4 className="font-bold text-gray-900 mb-1">{tech.name}</h4>
                  <p className="text-xs text-gray-600">{tech.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
