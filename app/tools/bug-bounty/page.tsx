'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Upload, Send, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

interface BugReport {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Draft' | 'Submitted' | 'Triaging' | 'Accepted' | 'Resolved' | 'Duplicate' | 'Closed';
  description: string;
  steps: string;
  impact: string;
  proofOfConcept: string;
  findings: string;
  reward?: number;
}

export default function BugBountyPage() {
  const [reports, setReports] = useState<BugReport[]>([
    {
      id: 'bb-001',
      title: 'Reflected XSS in Search Parameter',
      severity: 'High',
      status: 'Resolved',
      description: 'User input in search parameter is reflected without sanitization',
      steps: '1. Go to search page\n2. Enter: <script>alert("XSS")</script>\n3. Script executes in browser',
      impact: 'Attackers can steal session cookies and perform actions on behalf of users',
      proofOfConcept: 'Created PoC that captures cookies from victims',
      findings: 'Search functionality processes user input without HTML encoding',
      reward: 500,
    },
  ]);

  const [selectedReport, setSelectedReport] = useState<BugReport | null>(reports[0]);
  const [newReport, setNewReport] = useState<Partial<BugReport>>({
    severity: 'Medium',
    status: 'Draft',
    title: '',
    description: '',
    steps: '',
    impact: '',
    proofOfConcept: '',
    findings: '',
  });

  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'my-reports' | 'submit-report' | 'guidelines'>('my-reports');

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
    const colors: Record<string, string> = {
      'Draft': 'bg-gray-600',
      'Submitted': 'bg-blue-600',
      'Triaging': 'bg-purple-600',
      'Accepted': 'bg-green-600',
      'Resolved': 'bg-teal-600',
      'Duplicate': 'bg-yellow-600',
      'Closed': 'bg-red-600',
    };
    return colors[status] || 'bg-gray-600';
  };

  const handleSubmitReport = () => {
    if (newReport.title && newReport.description) {
      const report: BugReport = {
        id: `bb-${Date.now()}`,
        title: newReport.title || '',
        severity: (newReport.severity as any) || 'Medium',
        status: 'Submitted',
        description: newReport.description || '',
        steps: newReport.steps || '',
        impact: newReport.impact || '',
        proofOfConcept: newReport.proofOfConcept || '',
        findings: newReport.findings || '',
      };
      setReports([...reports, report]);
      setSelectedReport(report);
      setNewReport({
        severity: 'Medium',
        status: 'Draft',
        title: '',
        description: '',
        steps: '',
        impact: '',
        proofOfConcept: '',
        findings: '',
      });
      setActiveTab('my-reports');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-security-dark via-slate-900 to-security-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="flex items-center gap-2 text-security-blue hover:text-cyan-400 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Bug Bounty Workflow</h1>
          <p className="text-gray-400">Report and manage security vulnerabilities responsibly</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('my-reports')}
            className={`px-4 py-3 font-semibold transition-colors ${
              activeTab === 'my-reports'
                ? 'text-security-blue border-b-2 border-security-blue'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            My Reports ({reports.length})
          </button>
          <button
            onClick={() => setActiveTab('submit-report')}
            className={`px-4 py-3 font-semibold transition-colors ${
              activeTab === 'submit-report'
                ? 'text-security-blue border-b-2 border-security-blue'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            Submit Report
          </button>
          <button
            onClick={() => setActiveTab('guidelines')}
            className={`px-4 py-3 font-semibold transition-colors ${
              activeTab === 'guidelines'
                ? 'text-security-blue border-b-2 border-security-blue'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            Guidelines
          </button>
        </div>

        {/* My Reports */}
        {activeTab === 'my-reports' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Report List */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 sticky top-4">
                <h2 className="text-lg font-bold text-white mb-4">Reports</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {reports.map((report) => (
                    <button
                      key={report.id}
                      onClick={() => setSelectedReport(report)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedReport?.id === report.id
                          ? 'bg-security-blue text-white'
                          : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                      }`}
                    >
                      <div className="font-semibold text-sm line-clamp-2">{report.title}</div>
                      <div className={`text-xs mt-1 px-2 py-0.5 rounded w-fit ${getSeverityColor(report.severity)}`}>
                        {report.severity}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Report Details */}
            {selectedReport && (
              <div className="lg:col-span-3 space-y-6">
                {/* Header */}
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">{selectedReport.title}</h2>
                      <p className="text-gray-400 text-sm">Report ID: {selectedReport.id}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${getSeverityColor(selectedReport.severity)}`}>
                        {selectedReport.severity}
                      </span>
                      <span className={`px-3 py-1 rounded text-sm font-semibold text-white ${getStatusColor(selectedReport.status)}`}>
                        {selectedReport.status}
                      </span>
                    </div>
                  </div>
                  {selectedReport.reward && (
                    <div className="bg-green-900/20 border border-green-700 rounded-lg p-3 inline-block">
                      <p className="text-green-400 font-semibold">Bounty Awarded: ${selectedReport.reward}</p>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                    <h3 className="font-bold text-white mb-3">Description</h3>
                    <p className="text-gray-300 text-sm">{selectedReport.description}</p>
                  </div>

                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                    <h3 className="font-bold text-white mb-3">Impact</h3>
                    <p className="text-gray-300 text-sm">{selectedReport.impact}</p>
                  </div>

                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                    <h3 className="font-bold text-white mb-3">Steps to Reproduce</h3>
                    <pre className="text-gray-300 text-xs whitespace-pre-wrap">{selectedReport.steps}</pre>
                  </div>

                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                    <h3 className="font-bold text-white mb-3">Proof of Concept</h3>
                    <p className="text-gray-300 text-sm">{selectedReport.proofOfConcept}</p>
                  </div>
                </div>

                {/* Findings */}
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="font-bold text-white mb-3">Technical Findings</h3>
                  <p className="text-gray-300 text-sm">{selectedReport.findings}</p>
                </div>

                {/* Comments Section */}
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Updates
                  </h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4 py-2">
                      <p className="text-gray-400 text-sm">Report submitted</p>
                      <p className="text-gray-300 font-semibold">Team received your report</p>
                    </div>
                    {selectedReport.status !== 'Draft' && (
                      <div className="border-l-4 border-green-500 pl-4 py-2">
                        <p className="text-gray-400 text-sm">Status: {selectedReport.status}</p>
                        <p className="text-gray-300 font-semibold">Report is under review</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Submit Report */}
        {activeTab === 'submit-report' && (
          <div className="max-w-3xl mx-auto bg-slate-800 border border-slate-700 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Submit New Bug Report</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Vulnerability Title *</label>
                <input
                  type="text"
                  value={newReport.title || ''}
                  onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                  placeholder="Brief title of the vulnerability"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-security-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Severity Level *</label>
                <select
                  value={newReport.severity || 'Medium'}
                  onChange={(e) => setNewReport({ ...newReport, severity: e.target.value as any })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-security-blue"
                >
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
                <textarea
                  value={newReport.description || ''}
                  onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                  placeholder="Detailed description of the vulnerability"
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-security-blue resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Steps to Reproduce</label>
                <textarea
                  value={newReport.steps || ''}
                  onChange={(e) => setNewReport({ ...newReport, steps: e.target.value })}
                  placeholder="1. Step one\n2. Step two\n3. Expected result"
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-security-blue resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Impact</label>
                <textarea
                  value={newReport.impact || ''}
                  onChange={(e) => setNewReport({ ...newReport, impact: e.target.value })}
                  placeholder="What is the impact of this vulnerability?"
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-security-blue resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Proof of Concept</label>
                <textarea
                  value={newReport.proofOfConcept || ''}
                  onChange={(e) => setNewReport({ ...newReport, proofOfConcept: e.target.value })}
                  placeholder="Code or detailed instructions to demonstrate the vulnerability"
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-security-blue resize-none"
                />
              </div>

              <button
                onClick={handleSubmitReport}
                disabled={!newReport.title || !newReport.description}
                className="w-full py-3 bg-security-blue hover:bg-blue-600 disabled:opacity-50 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Report
              </button>
            </div>
          </div>
        )}

        {/* Guidelines */}
        {activeTab === 'guidelines' && (
          <div className="max-w-3xl space-y-6">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-security-blue" />
                Responsible Disclosure Guidelines
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li>• Report vulnerabilities to us before public disclosure</li>
                <li>• Give us 90 days to patch before sharing details publicly</li>
                <li>• Don't access data beyond what's needed to prove the vulnerability</li>
                <li>• Don't disrupt services or interrupt users</li>
                <li>• Don't perform denial-of-service attacks or load testing</li>
              </ul>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-security-blue" />
                What We're Looking For
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li>• SQL Injection and other injection flaws</li>
                <li>• Cross-Site Scripting (XSS)</li>
                <li>• Cross-Site Request Forgery (CSRF)</li>
                <li>• Authentication and authorization bypasses</li>
                <li>• Insecure direct object references</li>
                <li>• Information disclosure and data leaks</li>
                <li>• Security misconfiguration</li>
              </ul>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4">Bounty Amounts</h3>
              <div className="space-y-2 text-gray-300">
                <p><span className="font-semibold text-red-400">Critical:</span> $1,000 - $5,000</p>
                <p><span className="font-semibold text-orange-400">High:</span> $500 - $1,000</p>
                <p><span className="font-semibold text-yellow-400">Medium:</span> $100 - $500</p>
                <p><span className="font-semibold text-blue-400">Low:</span> $50 - $100</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
