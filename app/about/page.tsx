import { Heart, Target, Eye, Users, Award, TrendingUp, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'We prioritize the safety of all road users through education and awareness',
  },
  {
    icon: Heart,
    title: 'Passion for Education',
    description: 'We believe in making learning accessible, engaging, and effective for everyone',
  },
  {
    icon: TrendingUp,
    title: 'Continuous Innovation',
    description: 'We constantly improve our platform with the latest technology and feedback',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'We build features based on the needs of Albanian drivers and learners',
  },
];

const milestones = [
  { year: '2022', event: 'SmartDrive EDU founded with a vision to improve road safety in Albania' },
  { year: '2023', event: 'Launched voice assistant feature and reached 5,000 users' },
  { year: '2024', event: 'Expanded to kids education and achieved 15,000+ active users' },
  { year: '2025', event: 'Recognized as Albania\'s leading driving education platform' },
];

const team = [
  { role: 'CEO & Founder', name: 'Innovation Leader', icon: '👔' },
  { role: 'CTO', name: 'Tech Visionary', icon: '💻' },
  { role: 'Head of Education', name: 'Learning Expert', icon: '📚' },
  { role: 'Lead Designer', name: 'UX Specialist', icon: '🎨' },
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-blue-500 to-green-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Heart className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">About SmartDrive EDU</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              We're on a mission to make Albanian roads safer through innovative
              education and voice-powered technology
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                Our Vision
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                <Eye className="inline h-10 w-10 text-green-500 mr-3" />
                Safer Roads for Everyone
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                SmartDrive EDU was born from a simple observation: traditional driving
                education in Albania needed a modern, technology-driven transformation.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We envision a future where every driver has access to world-class education,
                real-time safety assistance, and continuous learning opportunities. By
                combining voice technology, gamification, and comprehensive educational
                content, we're not just teaching people to drive—we're creating a culture
                of safety on Albanian roads.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl p-8 shadow-xl">
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center">
                        <Target className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Our Mission</h3>
                    </div>
                    <p className="text-gray-600">
                      Empower every Albanian driver with the knowledge, skills, and
                      real-time assistance needed to navigate roads safely and confidently.
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Our Impact</h3>
                    </div>
                    <p className="text-gray-600">
                      Over 15,000 users trained, 98% pass rate, and a measurable
                      reduction in traffic incidents among our community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow border-2">
                  <CardContent className="p-8 text-center">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our growth</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <div className="text-2xl font-bold text-green-500 mb-2">
                        {milestone.year}
                      </div>
                      <p className="text-gray-700">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg" />
                  </div>
                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-green-500 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-white/90">
              Passionate professionals dedicated to road safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/20 transition-all">
                <div className="text-6xl mb-4">{member.icon}</div>
                <h3 className="text-xl font-bold mb-2">{member.role}</h3>
                <p className="text-white/80">{member.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Whether you're a learner driver, a parent teaching your children about road safety,
            or someone committed to making Albanian roads safer, we invite you to join our
            growing community. Together, we can create a safer future for everyone.
          </p>
          <div className="inline-flex items-center space-x-2 text-green-600 font-semibold text-lg">
            <Heart className="h-6 w-6" />
            <span>Drive Safer, Learn Smarter</span>
          </div>
        </div>
      </section>
    </div>
  );
}
