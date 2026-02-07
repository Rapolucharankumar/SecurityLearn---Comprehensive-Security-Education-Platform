'use client';

import Link from 'next/link';
import { Shield, Lock, Crosshair, Brain, Zap, Trophy } from 'lucide-react';

const tools = [
  {
    id: 'password-strength',
    name: 'Password Strength Analyzer',
    description: 'Advanced password strength checker with real-time feedback',
    icon: Lock,
    href: '/tools/password-strength',
    color: 'from-blue-600 to-blue-400',
  },
  {
    id: 'vulnerability-simulator',
    name: 'Vulnerability Simulator',
    description: 'Interactive OWASP Top 10 vulnerability scenarios',
    icon: Zap,
    href: '/tools/vulnerability-simulator',
    color: 'from-red-600 to-red-400',
  },
  {
    id: 'penetration-tester',
    name: 'Penetration Testing Lab',
    description: 'Learn pentesting techniques in controlled environments',
    icon: Crosshair,
    href: '/tools/penetration-tester',
    color: 'from-orange-600 to-orange-400',
  },
  {
    id: 'security-audit',
    name: 'Security Audit Tool',
    description: 'Comprehensive security assessment and reporting',
    icon: Shield,
    href: '/tools/security-audit',
    color: 'from-green-600 to-green-400',
  },
  {
    id: 'training-platform',
    name: 'Security Awareness Training',
    description: 'Interactive lessons on security best practices',
    icon: Brain,
    href: '/tools/training-platform',
    color: 'from-purple-600 to-purple-400',
  },
  {
    id: 'bug-bounty',
    name: 'Bug Bounty Workflow',
    description: 'Responsible disclosure and bug bounty simulation',
    icon: Trophy,
    href: '/tools/bug-bounty',
    color: 'from-yellow-600 to-yellow-400',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-security-dark via-slate-900 to-security-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-security-blue" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-security-blue via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              SecurityLearn
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Master cybersecurity through interactive tools, challenges, and real-world scenarios. All in one platform.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const IconComponent = tool.icon;
            return (
              <Link key={tool.id} href={tool.href}>
                <div className="group relative h-full cursor-pointer overflow-hidden rounded-lg bg-slate-800 border border-slate-700 hover:border-security-blue transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  {/* Content */}
                  <div className="relative p-6 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${tool.color} bg-opacity-10`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h2 className="text-lg font-bold text-white group-hover:text-security-blue transition-colors">
                        {tool.name}
                      </h2>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 flex-grow">
                      {tool.description}
                    </p>
                    <button className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-security-blue to-cyan-500 text-white font-semibold group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300 transform group-hover:scale-105">
                      Launch Tool →
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="mt-20 p-8 rounded-lg bg-slate-800 border border-slate-700">
          <h2 className="text-2xl font-bold mb-6 text-white">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-security-blue font-bold text-lg">✓</span>
              <div>
                <h3 className="font-semibold text-white">Interactive Learning</h3>
                <p className="text-gray-400 text-sm">Hands-on experience with real-world security challenges</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-security-blue font-bold text-lg">✓</span>
              <div>
                <h3 className="font-semibold text-white">Controlled Environment</h3>
                <p className="text-gray-400 text-sm">Safe sandbox for learning without real-world consequences</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-security-blue font-bold text-lg">✓</span>
              <div>
                <h3 className="font-semibold text-white">Comprehensive Tools</h3>
                <p className="text-gray-400 text-sm">All essential security tools integrated in one platform</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-security-blue font-bold text-lg">✓</span>
              <div>
                <h3 className="font-semibold text-white">Progress Tracking</h3>
                <p className="text-gray-400 text-sm">Monitor your security knowledge growth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
