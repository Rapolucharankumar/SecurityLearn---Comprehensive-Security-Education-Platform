'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface AuditItem {
  id: string;
  category: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
  status: 'Pass' | 'Fail' | 'Review';
  description: string;
  recommendation: string;
}

const auditItems: AuditItem[] = [
  {
    id: 'ssl-tls',
    category: 'SSL/TLS',
    title: 'HTTPS Enabled',
    severity: 'Critical',
    status: 'Pass',
    description: 'Website uses HTTPS with valid SSL/TLS certificate',
    recommendation: 'Enforce HTTPS with HSTS headers to prevent downgrade attacks',
  },
  {
    id: 'weak-cipher',
    category: 'SSL/TLS',
    title: 'Weak Cipher Suites',
    severity: 'High',
    status: 'Fail',
    description: 'Server accepts deprecated cipher suites (RC4, DES)',
    recommendation: 'Remove weak ciphers and use only TLS 1.2+. Test with: openssl s_client -connect host:443',
  },
  {
    id: 'headers',
    category: 'HTTP Headers',
    title: 'Security Headers',
    severity: 'High',
    status: 'Fail',
    description: 'Missing important security headers',
    recommendation: 'Implement: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options',
  },
  {
    id: 'caching',
    category: 'HTTP Headers',
    title: 'Cache Control',
    severity: 'Medium',
    status: 'Pass',
    description: 'Proper cache control headers implemented',
    recommendation: 'Continue monitoring sensitive pages are not cached',
  },
  {
    id: 'sql-injection',
    category: 'Input Validation',
    title: 'SQL Injection Protection',
    severity: 'Critical',
    status: 'Pass',
    description: 'Parameterized queries used for database access',
    recommendation: 'Regularly update dependencies and run automated scanning',
  },
  {
    id: 'csrf',
    category: 'CSRF Protection',
    title: 'CSRF Tokens',
    severity: 'High',
    status: 'Fail',
    description: 'CSRF tokens not implemented for state-changing operations',
    recommendation: 'Implement CSRF tokens for all POST/PUT/DELETE requests',
  },
  {
    id: 'auth',
    category: 'Authentication',
    title: 'Password Hashing',
    severity: 'Critical',
    status: 'Pass',
    description: 'Passwords hashed using bcrypt with proper salt rounds',
    recommendation: 'Consider migrating to argon2 for enhanced security',
  },
  {
    id: 'mfa',
    category: 'Authentication',
    title: 'Multi-Factor Authentication',
    severity: 'High',
    status: 'Review',
    description: 'MFA available for admin accounts but not enforced globally',
    recommendation: 'Require MFA for all users, especially admin and sensitive roles',
  },
];

const categories = Array.from(new Set(auditItems.map(item => item.category)));

export default function SecurityAuditPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'High':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'Medium':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'Low':
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'High':
        return 'bg-orange-900 text-orange-200 border-orange-700';
      case 'Medium':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'Low':
        return 'bg-blue-900 text-blue-200 border-blue-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pass':
        return 'bg-green-600 text-white';
      case 'Fail':
        return 'bg-red-600 text-white';
      case 'Review':
        return 'bg-yellow-600 text-white';
      default:
        return 'bg-gray-600 text-white';
    }
  };

  const filteredItems = selectedCategory
    ? auditItems.filter(item => item.category === selectedCategory)
    : auditItems;

  const stats = {
    total: auditItems.length,
    pass: auditItems.filter(i => i.status === 'Pass').length,
    fail: auditItems.filter(i => i.status === 'Fail').length,
    review: auditItems.filter(i => i.status === 'Review').length,
  };

  const score = Math.round((stats.pass / stats.total) * 100);

  return (
    <main className="min-h-screen bg-gradient-to-br from-security-dark via-slate-900 to-security-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="flex items-center gap-2 text-security-blue hover:text-cyan-400 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Security Audit Tool</h1>
          <p className="text-gray-400">Comprehensive security assessment report</p>
        </div>

        {/* Score Card */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 border border-blue-700 rounded-lg p-6">
            <p className="text-gray-300 text-sm mb-2">Security Score</p>
            <p className="text-4xl font-bold text-white">{score}%</p>
          </div>
          <div className="bg-gradient-to-br from-green-900 to-green-800 border border-green-700 rounded-lg p-6">
            <p className="text-gray-300 text-sm mb-2">Passed</p>
            <p className="text-4xl font-bold text-green-400">{stats.pass}</p>
          </div>
          <div className="bg-gradient-to-br from-red-900 to-red-800 border border-red-700 rounded-lg p-6">
            <p className="text-gray-300 text-sm mb-2">Failed</p>
            <p className="text-4xl font-bold text-red-400">{stats.fail}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-900 to-yellow-800 border border-yellow-700 rounded-lg p-6">
            <p className="text-gray-300 text-sm mb-2">Needs Review</p>
            <p className="text-4xl font-bold text-yellow-400">{stats.review}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Category Filter */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 sticky top-4">
              <h2 className="text-lg font-bold text-white mb-4">Categories</h2>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                    selectedCategory === null
                      ? 'bg-security-blue text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  All Items
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === category
                        ? 'bg-security-blue text-white'
                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Audit Items */}
          <div className="lg:col-span-3 space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition-all"
              >
                <button
                  onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left flex-1">
                    {getSeverityIcon(item.severity)}
                    <div className="flex-1">
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${getSeverityColor(item.severity)}`}>
                        {item.severity}
                      </span>
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </button>

                {expandedItem === item.id && (
                  <div className="border-t border-slate-700 px-6 py-4 bg-slate-900">
                    <p className="text-gray-300 mb-4">{item.description}</p>
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                      <h4 className="font-semibold text-yellow-400 mb-2">Recommendation:</h4>
                      <p className="text-gray-300 text-sm">{item.recommendation}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
