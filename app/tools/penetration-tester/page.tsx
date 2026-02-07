'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Play, Pause, RotateCcw, Target } from 'lucide-react';

interface Challenge {
  id: string;
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  objective: string;
  hints: string[];
  solution: string;
  points: number;
}

const challenges: Challenge[] = [
  {
    id: 'port-scan',
    name: 'Port Scanning Basics',
    difficulty: 'Easy',
    objective: 'Identify open ports on the target system using common scanning techniques',
    hints: [
      'Tools like nmap can scan ports',
      'Common ports: 22 (SSH), 80 (HTTP), 443 (HTTPS), 3306 (MySQL)',
      'Syntax: nmap -sV targethost',
    ],
    solution: 'nmap -sV 192.168.1.100 reveals open services and versions',
    points: 100,
  },
  {
    id: 'enum-services',
    name: 'Service Enumeration',
    difficulty: 'Medium',
    objective: 'Gather information about running services and their versions',
    hints: [
      'Use banner grabbing techniques',
      'Try connecting directly to services',
      'Look for version disclosure in responses',
      'netcat (nc) can be useful here',
    ],
    solution: 'Connect to each open port and analyze the response headers',
    points: 150,
  },
  {
    id: 'vuln-research',
    name: 'Vulnerability Research',
    difficulty: 'Medium',
    objective: 'Research known vulnerabilities in identified services',
    hints: [
      'Use CVE databases (cve.mitre.org, nvd.nist.gov)',
      'Check exploitdb.com for public exploits',
      'Cross-reference version numbers with known vulnerabilities',
      'Use automated tools like searchsploit',
    ],
    solution: 'Map service versions to known CVEs and available exploits',
    points: 150,
  },
  {
    id: 'web-recon',
    name: 'Web Application Reconnaissance',
    difficulty: 'Hard',
    objective: 'Map web application structure and identify potential entry points',
    hints: [
      'Tools: Burp Suite, OWASP ZAP',
      'Analyze robots.txt and sitemap.xml',
      'Enumerate directories and files',
      'Inspect JavaScript files for API endpoints',
      'Look for comments in HTML/JS',
    ],
    solution: 'Combine automated scanning with manual analysis to build application map',
    points: 200,
  },
];

export default function PenetrationTesterPage() {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(challenges[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'Medium':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'Hard':
        return 'bg-red-900 text-red-200 border-red-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const completeChallenge = () => {
    if (selectedChallenge && !completedChallenges.includes(selectedChallenge.id)) {
      setCompletedChallenges([...completedChallenges, selectedChallenge.id]);
    }
  };

  const totalPoints = challenges
    .filter(c => completedChallenges.includes(c.id))
    .reduce((sum, c) => sum + c.points, 0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-security-dark via-slate-900 to-security-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="flex items-center gap-2 text-security-blue hover:text-cyan-400 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-white">Penetration Testing Laboratory</h1>
              <p className="text-gray-400">Practice real-world penetration testing techniques</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm">Total Points</p>
              <p className="text-3xl font-bold text-security-blue">{totalPoints}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Challenge List */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 sticky top-4">
              <h2 className="text-lg font-bold text-white mb-4">Challenges</h2>
              <div className="space-y-2">
                {challenges.map((challenge) => (
                  <button
                    key={challenge.id}
                    onClick={() => {
                      setSelectedChallenge(challenge);
                      setShowSolution(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedChallenge?.id === challenge.id
                        ? 'bg-security-blue text-white'
                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-sm">{challenge.name}</div>
                        <div className={`text-xs mt-1 px-2 py-0.5 rounded w-fit ${getDifficultyColor(challenge.difficulty)}`}>
                          {challenge.difficulty}
                        </div>
                      </div>
                      {completedChallenges.includes(challenge.id) && (
                        <span className="ml-2 text-green-400">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Challenge Details */}
          {selectedChallenge && (
            <div className="lg:col-span-3 space-y-6">
              {/* Header */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{selectedChallenge.name}</h2>
                    <div className="flex gap-3">
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${getDifficultyColor(selectedChallenge.difficulty)}`}>
                        {selectedChallenge.difficulty}
                      </span>
                      <span className="px-3 py-1 rounded text-sm font-semibold bg-slate-700 text-slate-300">
                        {selectedChallenge.points} points
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-lg">{selectedChallenge.objective}</p>
              </div>

              {/* Hint System */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="font-bold text-white mb-4">Hints</h3>
                <div className="space-y-3">
                  {selectedChallenge.hints.map((hint, idx) => (
                    <div key={idx} className="bg-slate-700 rounded-lg p-3 border border-slate-600">
                      <p className="text-sm text-gray-300">
                        <span className="font-semibold text-security-blue">Hint {idx + 1}:</span> {hint}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simulation Area */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="font-bold text-white mb-4">Attack Simulation</h3>
                <div className="bg-slate-900 rounded-lg p-4 mb-4 font-mono text-sm text-gray-300 border border-slate-600">
                  <div className="text-green-400">$ nmap -sV {isRunning ? '192.168.1.100' : '...'}</div>
                  <div className="mt-2 text-gray-400">
                    {isRunning ? (
                      <>
                        <div>Starting Nmap 7.93 scan...</div>
                        <div className="animate-pulse">Scanning target... ▌</div>
                      </>
                    ) : (
                      <div>Ready to start attack simulation</div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsRunning(!isRunning)}
                    className="flex items-center gap-2 px-4 py-2 bg-security-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isRunning ? 'Pause' : 'Start'} Simulation
                  </button>
                  <button
                    onClick={() => {
                      setIsRunning(false);
                      setShowSolution(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </button>
                </div>
              </div>

              {/* Solution & Completion */}
              <div className="space-y-4">
                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                    showSolution
                      ? 'bg-slate-700 text-white'
                      : 'bg-orange-600 hover:bg-orange-700 text-white'
                  }`}
                >
                  {showSolution ? 'Hide Solution' : 'Show Solution'}
                </button>

                {showSolution && (
                  <div className="bg-blue-900 border border-blue-700 rounded-lg p-4">
                    <p className="text-blue-200 text-sm">
                      <span className="font-semibold">Solution:</span> {selectedChallenge.solution}
                    </p>
                  </div>
                )}

                {!completedChallenges.includes(selectedChallenge.id) && (
                  <button
                    onClick={completeChallenge}
                    className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Target className="w-4 h-4" />
                    Mark as Completed
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
