'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Copy, Check } from 'lucide-react';

interface PasswordStrength {
  score: number;
  feedback: string[];
  suggestions: string[];
  crackTime: string;
}

export default function PasswordStrengthPage() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState<PasswordStrength | null>(null);
  const [copied, setCopied] = useState(false);

  // Simulated zxcvbn-like password analysis
  const analyzePassword = (pwd: string): PasswordStrength => {
    let score = 0;
    const feedback: string[] = [];
    const suggestions: string[] = [];

    if (pwd.length === 0) {
      return { score: 0, feedback: ['Enter a password'], suggestions: [], crackTime: 'Instantly' };
    }

    // Length check
    if (pwd.length < 6) {
      feedback.push('Too short');
      suggestions.push('Use at least 8-12 characters');
    } else if (pwd.length < 8) {
      score += 1;
      suggestions.push('Consider using more characters');
    } else if (pwd.length >= 8 && pwd.length < 12) {
      score += 2;
    } else {
      score += 3;
    }

    // Character variety
    if (/[a-z]/.test(pwd)) {
      feedback.push('✓ Lowercase letters');
      score += 1;
    } else {
      suggestions.push('Add lowercase letters');
    }

    if (/[A-Z]/.test(pwd)) {
      feedback.push('✓ Uppercase letters');
      score += 1;
    } else {
      suggestions.push('Add uppercase letters');
    }

    if (/[0-9]/.test(pwd)) {
      feedback.push('✓ Numbers');
      score += 1;
    } else {
      suggestions.push('Add numbers');
    }

    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) {
      feedback.push('✓ Special characters');
      score += 2;
    } else {
      suggestions.push('Add special characters (!@#$%...)');
    }

    // Common patterns
    const commonPatterns = ['123456', 'password', 'qwerty', 'letmein', 'abc123'];
    if (commonPatterns.some(p => pwd.toLowerCase().includes(p))) {
      score = Math.max(0, score - 2);
      suggestions.push('Avoid common patterns and words');
    }

    // Crack time estimation
    const possibleChars = (pwd.length > 0 ? 26 : 0) + 
                         (/[A-Z]/.test(pwd) ? 26 : 0) + 
                         (/[0-9]/.test(pwd) ? 10 : 0) + 
                         (/[!@#$%^&*]/.test(pwd) ? 32 : 0);
    
    const possibilities = Math.pow(possibleChars, pwd.length);
    let crackTime = 'Instantly';
    
    if (possibilities > 1e6) crackTime = 'Less than 1 second';
    if (possibilities > 1e12) crackTime = '1 second';
    if (possibilities > 1e18) crackTime = '1 hour';
    if (possibilities > 1e24) crackTime = '1 day';
    if (possibilities > 1e30) crackTime = '1 year';
    if (possibilities > 1e36) crackTime = '100+ years';

    return {
      score: Math.min(5, Math.max(0, score)),
      feedback,
      suggestions,
      crackTime,
    };
  };

  useEffect(() => {
    setStrength(analyzePassword(password));
  }, [password]);

  const getStrengthColor = () => {
    if (!strength) return 'bg-gray-600';
    if (strength.score <= 1) return 'bg-red-600';
    if (strength.score <= 2) return 'bg-orange-600';
    if (strength.score <= 3) return 'bg-yellow-600';
    if (strength.score <= 4) return 'bg-lime-600';
    return 'bg-green-600';
  };

  const getStrengthLabel = () => {
    if (!strength) return 'Unknown';
    const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    return labels[strength.score];
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-security-dark via-slate-900 to-security-dark">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="flex items-center gap-2 text-security-blue hover:text-cyan-400 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Password Strength Analyzer</h1>
          <p className="text-gray-400 mb-6">Get real-time feedback on password quality and security</p>

          {/* Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Enter Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Type your password here..."
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-security-blue focus:ring-1 focus:ring-security-blue"
              />
              {password && (
                <button
                  onClick={copyToClipboard}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 hover:bg-slate-600 rounded transition-colors"
                >
                  {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
                </button>
              )}
            </div>
          </div>

          {password && strength && (
            <>
              {/* Strength Meter */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-300">Strength</label>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
                    strength.score <= 1 ? 'bg-red-600' :
                    strength.score <= 2 ? 'bg-orange-600' :
                    strength.score <= 3 ? 'bg-yellow-600' :
                    strength.score <= 4 ? 'bg-lime-600' :
                    'bg-green-600'
                  }`}>
                    {getStrengthLabel()}
                  </span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${getStrengthColor()}`}
                    style={{ width: `${(strength.score / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Length</p>
                  <p className="text-2xl font-bold text-security-blue">{password.length}</p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Estimated Crack Time</p>
                  <p className="text-lg font-bold text-yellow-400">{strength.crackTime}</p>
                </div>
              </div>

              {/* Feedback */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-300 mb-3">Character Types</h3>
                <div className="space-y-2">
                  {strength.feedback.length > 0 ? (
                    strength.feedback.map((fb, idx) => (
                      <div key={idx} className="text-sm text-green-400">{fb}</div>
                    ))
                  ) : (
                    <div className="text-sm text-gray-400">No character varieties detected</div>
                  )}
                </div>
              </div>

              {/* Suggestions */}
              {strength.suggestions.length > 0 && (
                <div className="bg-orange-900 bg-opacity-20 border border-orange-700 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-orange-400 mb-2">Suggestions for Improvement</h3>
                  <ul className="space-y-1">
                    {strength.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="text-sm text-orange-300">• {suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
