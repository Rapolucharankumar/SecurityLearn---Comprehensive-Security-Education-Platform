'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Circle, Award } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  module: string;
  content: string;
  quiz: Array<{
    question: string;
    options: string[];
    correct: number;
  }>;
  completed: boolean;
}

const lessons: Lesson[] = [
  {
    id: 'phishing-basics',
    title: 'Phishing Attacks 101',
    module: 'Social Engineering',
    content:
      'Phishing is a social engineering attack that tricks users into revealing sensitive information or installing malware. Attackers send deceptive emails or messages that appear to come from trusted sources, convincing users to click malicious links or download infected files.',
    quiz: [
      {
        question: 'What is the primary goal of a phishing attack?',
        options: [
          'To steal sensitive information',
          'To slow down network performance',
          'To increase website traffic',
          'To improve security awareness',
        ],
        correct: 0,
      },
      {
        question: 'How can you identify a phishing email?',
        options: [
          'Check sender address carefully, look for urgency/threats, examine links before clicking',
          "It's impossible to identify phishing emails",
          'All emails from large companies are legitimate',
          'Phishing emails always have spelling errors',
        ],
        correct: 0,
      },
    ],
    completed: false,
  },
  {
    id: 'password-security',
    title: 'Strong Password Practices',
    module: 'Access Control',
    content:
      'Strong passwords are your first line of defense. A secure password should be at least 12 characters long, include uppercase and lowercase letters, numbers, and special characters. Never reuse passwords across different accounts, and consider using a password manager.',
    quiz: [
      {
        question: 'What makes a password strong?',
        options: [
          'Long (12+ chars), mix of character types, unique',
          'Your name repeated twice',
          'Just numbers',
          'The same across all accounts',
        ],
        correct: 0,
      },
      {
        question: 'What is a password manager?',
        options: [
          'A secure tool to store and manage passwords',
          'A person who manages passwords',
          'A type of antivirus software',
          'A browser extension that shows passwords',
        ],
        correct: 0,
      },
    ],
    completed: false,
  },
  {
    id: 'mfa-importance',
    title: 'Multi-Factor Authentication',
    module: 'Access Control',
    content:
      'Multi-Factor Authentication (MFA) adds an extra layer of security by requiring multiple verification methods. Even if someone gets your password, they cannot access your account without the second factor (like a code from your phone).',
    quiz: [
      {
        question: 'What is MFA?',
        options: [
          'Multiple verification methods required to access an account',
          'A type of malware',
          'Another name for a firewall',
          'An email security protocol',
        ],
        correct: 0,
      },
    ],
    completed: false,
  },
  {
    id: 'data-protection',
    title: 'Data Protection Best Practices',
    module: 'Data Security',
    content:
      'Data protection includes encryption, regular backups, access controls, and safe disposal. Encrypt sensitive data both in transit (HTTPS) and at rest. Keep regular backups of critical data. Implement access controls and delete data securely when no longer needed.',
    quiz: [
      {
        question: 'What does encryption do?',
        options: [
          'Converts data into unreadable format that requires a key to decrypt',
          'Deletes all data',
          'Makes backups unnecessary',
          'Prevents network connections',
        ],
        correct: 0,
      },
    ],
    completed: false,
  },
];

export default function TrainingPlatformPage() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(lessons[0]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [lessons_state, setLessons] = useState(lessons);

  const modules = Array.from(new Set(lessons.map(l => l.module)));

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setUserAnswers(newAnswers);
  };

  const submitQuiz = () => {
    if (selectedLesson) {
      const correctCount = selectedLesson.quiz.reduce((count, q, idx) => {
        return count + (userAnswers[idx] === q.correct ? 1 : 0);
      }, 0);

      const passScore = Math.ceil(selectedLesson.quiz.length * 0.75);
      if (correctCount >= passScore) {
        setLessons(
          lessons_state.map(l =>
            l.id === selectedLesson.id ? { ...l, completed: true } : l
          )
        );
      }

      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setShowResults(false);
  };

  const completedCount = lessons_state.filter(l => l.completed).length;
  const progress = Math.round((completedCount / lessons_state.length) * 100);

  if (!selectedLesson) return null;

  const currentQuestion = selectedLesson.quiz[currentQuestionIndex];
  const correctCount = showResults
    ? selectedLesson.quiz.reduce((count, q, idx) => {
        return count + (userAnswers[idx] === q.correct ? 1 : 0);
      }, 0)
    : 0;

  return (
    <main className="min-h-screen bg-gradient-to-br from-security-dark via-slate-900 to-security-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="flex items-center gap-2 text-security-blue hover:text-cyan-400 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Security Awareness Training</h1>
          <p className="text-gray-400">Learn security best practices through interactive lessons</p>
        </div>

        {/* Progress */}
        <div className="mb-8 bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Your Progress</h2>
            <span className="text-2xl font-bold text-security-blue">{progress}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-security-blue transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-400 text-sm mt-3">
            {completedCount} of {lessons_state.length} lessons completed
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Lesson List */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 sticky top-4">
              <h2 className="text-lg font-bold text-white mb-4">Lessons</h2>
              <div className="space-y-3">
                {modules.map((module) => (
                  <div key={module}>
                    <h3 className="text-sm font-semibold text-gray-400 px-2 mb-2">{module}</h3>
                    <div className="space-y-2">
                      {lessons_state
                        .filter(l => l.module === module)
                        .map((lesson) => (
                          <button
                            key={lesson.id}
                            onClick={() => {
                              setSelectedLesson(
                                lessons_state.find(l => l.id === lesson.id) || lesson
                              );
                              setCurrentQuestionIndex(0);
                              setUserAnswers([]);
                              setShowResults(false);
                            }}
                            className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                              selectedLesson.id === lesson.id
                                ? 'bg-security-blue text-white'
                                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                            }`}
                          >
                            {lesson.completed ? (
                              <CheckCircle className="w-4 h-4 flex-shrink-0 text-green-400" />
                            ) : (
                              <Circle className="w-4 h-4 flex-shrink-0" />
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold truncate">
                                {lesson.title}
                              </div>
                            </div>
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {!showResults ? (
              <>
                {/* Lesson Preview */}
                {userAnswers.length === 0 && (
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Award className="w-6 h-6 text-security-blue" />
                      <h2 className="text-2xl font-bold text-white">{selectedLesson.title}</h2>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">{selectedLesson.module}</p>
                    <div className="bg-slate-900 rounded-lg p-4 text-gray-300 leading-relaxed mb-6">
                      {selectedLesson.content}
                    </div>
                    <button
                      onClick={() => setUserAnswers([null])}
                      className="px-6 py-2 bg-security-blue hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
                    >
                      Start Quiz
                    </button>
                  </div>
                )}

                {/* Quiz */}
                {userAnswers.length > 0 && (
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">
                        Question {currentQuestionIndex + 1} of {selectedLesson.quiz.length}
                      </h3>
                      <div className="w-32 bg-slate-700 rounded-full h-2">
                        <div
                          className="h-full bg-security-blue transition-all"
                          style={{
                            width: `${((currentQuestionIndex + 1) / selectedLesson.quiz.length) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">{currentQuestion.question}</h4>
                      <div className="space-y-3">
                        {currentQuestion.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAnswer(idx)}
                            className={`w-full p-4 rounded-lg text-left transition-all border-2 ${
                              userAnswers[currentQuestionIndex] === idx
                                ? 'border-security-blue bg-blue-900 text-white'
                                : 'border-slate-600 bg-slate-700 text-gray-300 hover:border-slate-500'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 justify-between">
                      <button
                        onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                        disabled={currentQuestionIndex === 0}
                        className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white rounded-lg transition-colors"
                      >
                        Previous
                      </button>
                      {currentQuestionIndex < selectedLesson.quiz.length - 1 ? (
                        <button
                          onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                          disabled={userAnswers[currentQuestionIndex] === null}
                          className="px-4 py-2 bg-security-blue hover:bg-blue-600 disabled:opacity-50 text-white rounded-lg transition-colors"
                        >
                          Next
                        </button>
                      ) : (
                        <button
                          onClick={submitQuiz}
                          disabled={userAnswers.some(a => a === null)}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-lg transition-colors"
                        >
                          Submit Quiz
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 space-y-6">
                <div
                  className={`rounded-lg p-6 text-center ${
                    correctCount >= Math.ceil(selectedLesson.quiz.length * 0.75)
                      ? 'bg-green-900 border border-green-700'
                      : 'bg-red-900 border border-red-700'
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-2">
                    {correctCount >= Math.ceil(selectedLesson.quiz.length * 0.75)
                      ? '✓ Passed!'
                      : '✗ Try Again'}
                  </h3>
                  <p className="text-lg">
                    Score: {correctCount} out of {selectedLesson.quiz.length}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white mb-4">Results</h4>
                  <div className="space-y-3">
                    {selectedLesson.quiz.map((q, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border-2 ${
                          userAnswers[idx] === q.correct
                            ? 'bg-green-900 border-green-700'
                            : 'bg-red-900 border-red-700'
                        }`}
                      >
                        <p className="font-semibold text-white mb-2">{q.question}</p>
                        <p className="text-sm">
                          Your answer: <span className="font-semibold">{q.options[userAnswers[idx]!]}</span>
                        </p>
                        {userAnswers[idx] !== q.correct && (
                          <p className="text-sm mt-2">
                            Correct: <span className="font-semibold">{q.options[q.correct]}</span>
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={resetQuiz}
                  className="w-full px-4 py-2 bg-security-blue hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
                >
                  Retake Quiz
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
