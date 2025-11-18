'use client';

import { useState } from 'react';
import { GraduationCap, Trophy, Target, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const quizQuestions = [
  {
    question: 'What should you do when approaching a red traffic light?',
    options: ['Speed up to pass quickly', 'Stop completely', 'Slow down and proceed', 'Honk and continue'],
    correct: 1,
    explanation: 'You must stop completely at a red light and wait until it turns green.',
  },
  {
    question: 'What is the maximum speed limit in residential areas in Albania?',
    options: ['30 km/h', '40 km/h', '50 km/h', '60 km/h'],
    correct: 1,
    explanation: 'The speed limit in residential areas is typically 40 km/h unless otherwise posted.',
  },
  {
    question: 'When must you use your seatbelt?',
    options: ['Only on highways', 'Only when driving fast', 'Always when driving', 'Only in the front seat'],
    correct: 2,
    explanation: 'Seatbelts must be worn at all times while the vehicle is in motion, in all seats.',
  },
  {
    question: 'What does a yellow traffic light mean?',
    options: ['Speed up', 'Stop if safe to do so', 'Continue without change', 'Turn only'],
    correct: 1,
    explanation: 'Yellow light means caution - stop if you can do so safely, otherwise proceed with care.',
  },
];

const trafficSigns = [
  { name: 'Stop Sign', shape: 'octagon', color: 'bg-red-500', text: 'STOP', meaning: 'Come to complete stop' },
  { name: 'Yield', shape: 'triangle', color: 'bg-yellow-400', text: '▽', meaning: 'Give way to other traffic' },
  { name: 'Speed Limit', shape: 'circle', color: 'bg-white border-4 border-red-500', text: '50', meaning: 'Maximum speed 50 km/h' },
  { name: 'No Entry', shape: 'circle', color: 'bg-red-500', text: '⊘', meaning: 'Do not enter' },
  { name: 'Pedestrian Crossing', shape: 'square', color: 'bg-blue-500', text: '🚶', meaning: 'Watch for pedestrians' },
  { name: 'School Zone', shape: 'square', color: 'bg-yellow-400', text: '🏫', meaning: 'Children crossing area' },
];

export default function DrivingSchoolPage() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const [signGameStarted, setSignGameStarted] = useState(false);
  const [currentSign, setCurrentSign] = useState(0);
  const [signScore, setSignScore] = useState(0);
  const [signGameCompleted, setSignGameCompleted] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    setShowExplanation(true);
    if (selectedAnswer === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const handleSignGuess = (isCorrect: boolean) => {
    if (isCorrect) {
      setSignScore(signScore + 1);
    }

    if (currentSign < trafficSigns.length - 1) {
      setTimeout(() => {
        setCurrentSign(currentSign + 1);
      }, 1000);
    } else {
      setTimeout(() => {
        setSignGameCompleted(true);
      }, 1000);
    }
  };

  const resetSignGame = () => {
    setSignGameStarted(false);
    setCurrentSign(0);
    setSignScore(0);
    setSignGameCompleted(false);
  };

  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <GraduationCap className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Driving School</h1>
            <p className="text-xl text-blue-50 max-w-3xl mx-auto">
              Master Albanian road rules through interactive theory tests, practice quizzes,
              and fun mini-games. Learn at your own pace and track your progress.
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <CardTitle className="text-2xl flex items-center">
                <Target className="mr-3 h-6 w-6" />
                Interactive Theory Quiz
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {!quizStarted ? (
                <div className="text-center space-y-6">
                  <Trophy className="h-20 w-20 text-yellow-500 mx-auto" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Ready to Test Your Knowledge?
                  </h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Answer {quizQuestions.length} questions about Albanian traffic rules.
                    Get instant feedback and learn as you go!
                  </p>
                  <Button
                    size="lg"
                    onClick={() => setQuizStarted(true)}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    Start Quiz
                  </Button>
                </div>
              ) : quizCompleted ? (
                <div className="text-center space-y-6">
                  <Trophy className={`h-20 w-20 mx-auto ${score >= 3 ? 'text-green-500' : 'text-yellow-500'}`} />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Quiz Completed!
                  </h3>
                  <div className="text-5xl font-bold text-blue-500">
                    {score} / {quizQuestions.length}
                  </div>
                  <p className="text-gray-600">
                    {score >= 3 ? '🎉 Excellent work! You have a great understanding of traffic rules.' : '💪 Good effort! Review the material and try again.'}
                  </p>
                  <Button onClick={resetQuiz} size="lg">
                    Try Again
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
                      <span>Score: {score}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900">
                    {quizQuestions[currentQuestion].question}
                  </h3>

                  <div className="space-y-3">
                    {quizQuestions[currentQuestion].options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrect = index === quizQuestions[currentQuestion].correct;
                      const showResult = showExplanation;

                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(index)}
                          disabled={showExplanation}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            !showResult
                              ? isSelected
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300'
                              : isCorrect
                              ? 'border-green-500 bg-green-50'
                              : isSelected
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{option}</span>
                            {showResult && isCorrect && <span className="text-green-500">✓</span>}
                            {showResult && isSelected && !isCorrect && <span className="text-red-500">✗</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {showExplanation && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm font-semibold text-blue-900 mb-2">Explanation:</p>
                      <p className="text-sm text-blue-800">{quizQuestions[currentQuestion].explanation}</p>
                    </div>
                  )}

                  <div className="flex justify-between">
                    {!showExplanation ? (
                      <Button
                        onClick={handleSubmitAnswer}
                        disabled={selectedAnswer === null}
                        className="ml-auto"
                      >
                        Submit Answer
                      </Button>
                    ) : (
                      <Button onClick={handleNextQuestion} className="ml-auto">
                        {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
              <CardTitle className="text-2xl flex items-center">
                <Zap className="mr-3 h-6 w-6" />
                Traffic Signs Challenge
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {!signGameStarted ? (
                <div className="text-center space-y-6">
                  <div className="text-6xl">🚦</div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Learn Traffic Signs
                  </h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Test your knowledge of {trafficSigns.length} common traffic signs.
                    Can you identify them all?
                  </p>
                  <Button
                    size="lg"
                    onClick={() => setSignGameStarted(true)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-gray-900"
                  >
                    Start Game
                  </Button>
                </div>
              ) : signGameCompleted ? (
                <div className="text-center space-y-6">
                  <div className="text-6xl">🏆</div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Game Complete!
                  </h3>
                  <div className="text-5xl font-bold text-yellow-500">
                    {signScore} / {trafficSigns.length}
                  </div>
                  <p className="text-gray-600">
                    {signScore >= 5 ? '🌟 Amazing! You know your traffic signs!' : '📚 Keep practicing to improve!'}
                  </p>
                  <Button onClick={resetSignGame} size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
                    Play Again
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Sign {currentSign + 1} of {trafficSigns.length}</span>
                      <span>Score: {signScore}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((currentSign + 1) / trafficSigns.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <div className={`w-40 h-40 ${trafficSigns[currentSign].color} flex items-center justify-center text-white font-bold text-4xl rounded-lg shadow-xl ${
                        trafficSigns[currentSign].shape === 'octagon' ? 'clip-path-octagon' : ''
                      }`}>
                        {trafficSigns[currentSign].text}
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-gray-900">
                      What does this sign mean?
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => handleSignGuess(true)}
                        className="h-auto py-4"
                      >
                        {trafficSigns[currentSign].meaning}
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => handleSignGuess(false)}
                        className="h-auto py-4"
                      >
                        {trafficSigns[(currentSign + 1) % trafficSigns.length].meaning}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Additional Learning Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Theory Lessons</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive study materials covering all Albanian traffic laws
                </p>
                <Button variant="outline" className="w-full">Access Lessons</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Practice Tests</h3>
                <p className="text-gray-600 mb-4">
                  Full-length mock exams to prepare for your driving test
                </p>
                <Button variant="outline" className="w-full">Take Test</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
                <p className="text-gray-600 mb-4">
                  Monitor your learning journey and identify areas to improve
                </p>
                <Button variant="outline" className="w-full">View Stats</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
