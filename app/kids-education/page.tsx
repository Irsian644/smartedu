'use client';

import { useState } from 'react';
import { Baby, Star, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const trafficLightGame = {
  lights: ['red', 'yellow', 'green'],
  meanings: {
    red: { action: 'STOP', emoji: '🛑', color: 'bg-red-500' },
    yellow: { action: 'WAIT', emoji: '⚠️', color: 'bg-yellow-400' },
    green: { action: 'GO', emoji: '✅', color: 'bg-green-500' },
  },
};

const pedestrianSafety = [
  { question: 'Where should you cross the street?', options: ['Anywhere', 'At crosswalks', 'Between cars'], correct: 1, emoji: '🚸' },
  { question: 'What should you do before crossing?', options: ['Run quickly', 'Look both ways', 'Close your eyes'], correct: 1, emoji: '👀' },
  { question: 'When can you cross at a traffic light?', options: ['Red light', 'Yellow light', 'Green light'], correct: 2, emoji: '🚦' },
  { question: 'What should you wear at night?', options: ['Dark clothes', 'Bright clothes', 'No clothes'], correct: 1, emoji: '💡' },
];

const findTheMistake = [
  {
    scenario: 'Child riding bicycle',
    options: ['Wearing helmet', 'No helmet', 'Following rules'],
    mistake: 1,
    correct: 'Always wear a helmet when riding!',
    emoji: '🚴‍♀️',
  },
  {
    scenario: 'Crossing the street',
    options: ['Using crosswalk', 'Looking at phone', 'Holding parent\'s hand'],
    mistake: 1,
    correct: 'Never look at your phone while crossing!',
    emoji: '📱',
  },
  {
    scenario: 'In the car',
    options: ['Seatbelt on', 'Standing up', 'Sitting properly'],
    mistake: 1,
    correct: 'Always sit down and wear your seatbelt!',
    emoji: '🚗',
  },
];

export default function KidsEducationPage() {
  const [trafficLightActive, setTrafficLightActive] = useState<'red' | 'yellow' | 'green' | null>(null);
  const [trafficLightScore, setTrafficLightScore] = useState(0);

  const [safetyQuizActive, setSafetyQuizActive] = useState(false);
  const [currentSafetyQuestion, setCurrentSafetyQuestion] = useState(0);
  const [safetyScore, setSafetyScore] = useState(0);
  const [safetyAnswer, setSafetyAnswer] = useState<number | null>(null);

  const [mistakeGameActive, setMistakeGameActive] = useState(false);
  const [currentMistake, setCurrentMistake] = useState(0);
  const [mistakeScore, setMistakeScore] = useState(0);

  const handleTrafficLight = (color: 'red' | 'yellow' | 'green') => {
    setTrafficLightActive(color);

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `${color} light means ${trafficLightGame.meanings[color].action}`
      );
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      window.speechSynthesis.speak(utterance);
    }

    setTimeout(() => {
      setTrafficLightActive(null);
    }, 2000);
  };

  const handleSafetyAnswer = (index: number) => {
    setSafetyAnswer(index);
    const isCorrect = index === pedestrianSafety[currentSafetyQuestion].correct;

    if (isCorrect) {
      setSafetyScore(safetyScore + 1);
    }

    setTimeout(() => {
      if (currentSafetyQuestion < pedestrianSafety.length - 1) {
        setCurrentSafetyQuestion(currentSafetyQuestion + 1);
        setSafetyAnswer(null);
      } else {
        setSafetyQuizActive(false);
      }
    }, 1500);
  };

  const handleMistakeGuess = (index: number) => {
    const isCorrect = index === findTheMistake[currentMistake].mistake;

    if (isCorrect) {
      setMistakeScore(mistakeScore + 1);
    }

    setTimeout(() => {
      if (currentMistake < findTheMistake.length - 1) {
        setCurrentMistake(currentMistake + 1);
      } else {
        setMistakeGameActive(false);
      }
    }, 2000);
  };

  const resetSafetyQuiz = () => {
    setSafetyQuizActive(true);
    setCurrentSafetyQuestion(0);
    setSafetyScore(0);
    setSafetyAnswer(null);
  };

  const resetMistakeGame = () => {
    setMistakeGameActive(true);
    setCurrentMistake(0);
    setMistakeScore(0);
  };

  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Baby className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Kids Education</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Fun games and activities to teach children about road safety,
              traffic rules, and pedestrian awareness in a colorful, engaging way!
            </p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              🚦 Traffic Light Game
            </h2>
            <p className="text-xl text-gray-600">
              Click on each light to learn what it means!
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-gray-800 rounded-3xl p-8 shadow-2xl">
              <div className="space-y-8">
                {(Object.keys(trafficLightGame.meanings) as Array<'red' | 'yellow' | 'green'>).map((color) => {
                  const light = trafficLightGame.meanings[color];
                  const isActive = trafficLightActive === color;

                  return (
                    <button
                      key={color}
                      onClick={() => handleTrafficLight(color)}
                      className={`w-full h-32 rounded-full transition-all duration-300 ${
                        isActive ? `${light.color} scale-110 shadow-2xl` : 'bg-gray-600'
                      }`}
                    >
                      {isActive && (
                        <div className="text-white">
                          <div className="text-5xl mb-2">{light.emoji}</div>
                          <div className="text-2xl font-bold">{light.action}</div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 text-center">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Remember:</h3>
                <div className="space-y-2 text-left">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex-shrink-0" />
                    <span className="text-gray-700">Red = Stop and wait</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-yellow-400 flex-shrink-0" />
                    <span className="text-gray-700">Yellow = Get ready to stop</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Green = Safe to go</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-2xl border-4 border-blue-300">
            <CardContent className="p-8">
              {!safetyQuizActive ? (
                <div className="text-center space-y-6">
                  <div className="text-7xl">🚸</div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Pedestrian Safety Quiz
                  </h2>
                  <p className="text-xl text-gray-600">
                    Learn how to stay safe when walking!
                  </p>
                  {safetyScore > 0 && (
                    <div className="bg-yellow-100 border-4 border-yellow-300 rounded-2xl p-6">
                      <div className="text-5xl mb-2">⭐</div>
                      <p className="text-2xl font-bold text-gray-900">
                        You scored {safetyScore} out of {pedestrianSafety.length}!
                      </p>
                    </div>
                  )}
                  <Button
                    size="lg"
                    onClick={resetSafetyQuiz}
                    className="bg-blue-500 hover:bg-blue-600 text-xl px-8 py-6 h-auto"
                  >
                    {safetyScore > 0 ? 'Play Again' : 'Start Quiz'} 🎮
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="text-6xl mb-4">
                      {pedestrianSafety[currentSafetyQuestion].emoji}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Question {currentSafetyQuestion + 1} of {pedestrianSafety.length}
                    </h3>
                    <p className="text-xl text-gray-700">
                      {pedestrianSafety[currentSafetyQuestion].question}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {pedestrianSafety[currentSafetyQuestion].options.map((option, index) => {
                      const isSelected = safetyAnswer === index;
                      const isCorrect = index === pedestrianSafety[currentSafetyQuestion].correct;
                      const showResult = safetyAnswer !== null;

                      return (
                        <button
                          key={index}
                          onClick={() => handleSafetyAnswer(index)}
                          disabled={safetyAnswer !== null}
                          className={`p-6 rounded-2xl text-xl font-bold transition-all border-4 ${
                            !showResult
                              ? 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                              : isCorrect
                              ? 'border-green-400 bg-green-100'
                              : isSelected
                              ? 'border-red-400 bg-red-100'
                              : 'border-gray-300'
                          }`}
                        >
                          {option}
                          {showResult && isCorrect && ' ✅'}
                          {showResult && isSelected && !isCorrect && ' ❌'}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-center space-x-2">
                    {pedestrianSafety.map((_, index) => (
                      <div
                        key={index}
                        className={`w-4 h-4 rounded-full ${
                          index < currentSafetyQuestion
                            ? 'bg-green-500'
                            : index === currentSafetyQuestion
                            ? 'bg-blue-500'
                            : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-2xl border-4 border-purple-300">
            <CardContent className="p-8">
              {!mistakeGameActive ? (
                <div className="text-center space-y-6">
                  <div className="text-7xl">🔍</div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Find the Mistake!
                  </h2>
                  <p className="text-xl text-gray-600">
                    Can you spot what's wrong in these situations?
                  </p>
                  {mistakeScore > 0 && (
                    <div className="bg-purple-100 border-4 border-purple-300 rounded-2xl p-6">
                      <div className="text-5xl mb-2">🏆</div>
                      <p className="text-2xl font-bold text-gray-900">
                        You found {mistakeScore} out of {findTheMistake.length} mistakes!
                      </p>
                    </div>
                  )}
                  <Button
                    size="lg"
                    onClick={resetMistakeGame}
                    className="bg-purple-500 hover:bg-purple-600 text-xl px-8 py-6 h-auto"
                  >
                    {mistakeScore > 0 ? 'Play Again' : 'Start Game'} 🎯
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="text-7xl mb-4">
                      {findTheMistake[currentMistake].emoji}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Scenario: {findTheMistake[currentMistake].scenario}
                    </h3>
                    <p className="text-xl text-purple-600 font-semibold mb-2">
                      Click on what's WRONG:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {findTheMistake[currentMistake].options.map((option, index) => {
                      const isMistake = index === findTheMistake[currentMistake].mistake;

                      return (
                        <button
                          key={index}
                          onClick={() => handleMistakeGuess(index)}
                          className={`p-8 rounded-2xl text-lg font-bold transition-all border-4 ${
                            isMistake
                              ? 'border-red-400 hover:bg-red-100'
                              : 'border-green-400 hover:bg-green-100'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-yellow-100 border-4 border-yellow-300 rounded-2xl p-6 text-center">
                    <p className="text-lg font-bold text-gray-900">
                      💡 Tip: {findTheMistake[currentMistake].correct}
                    </p>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Safety Tips for Kids
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { emoji: '👀', title: 'Look Both Ways', tip: 'Always look left, right, and left again before crossing' },
              { emoji: '🤝', title: 'Hold Hands', tip: 'Hold an adult\'s hand when crossing streets' },
              { emoji: '🚸', title: 'Use Crosswalks', tip: 'Always cross at marked crosswalks or intersections' },
              { emoji: '💡', title: 'Be Visible', tip: 'Wear bright colors and reflective items at night' },
              { emoji: '🎒', title: 'No Distractions', tip: 'Put away phones and devices when crossing' },
              { emoji: '🚦', title: 'Obey Signals', tip: 'Wait for the green light or walk signal' },
              { emoji: '⚠️', title: 'Stay Alert', tip: 'Listen for cars and stay aware of your surroundings' },
              { emoji: '🛑', title: 'Stop at Curbs', tip: 'Always stop at the curb before entering the street' },
            ].map((tip, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2 border-gray-200">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4">{tip.emoji}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.tip}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
