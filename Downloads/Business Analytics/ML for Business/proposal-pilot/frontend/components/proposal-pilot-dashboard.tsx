'use client';

import React, { useState } from 'react';
import { UploadCloud, FileText, Settings, LayoutDashboard, CheckCircle } from 'lucide-react';

export default function ProposalPilotDashboard() {
  const [rfpText, setRfpText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedProposal, setGeneratedProposal] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!rfpText.trim()) {
      setError('Please enter RFP text');
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedProposal('');

    try {
      const response = await fetch('http://localhost:8000/api/generate-proposal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: rfpText }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setGeneratedProposal(data.proposal);
    } catch (err) {
      setError(`Error generating proposal: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-white tracking-tight">ProposalPilot</h1>
          <p className="text-xs text-slate-400 mt-1">Enterprise Agent OS</p>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a href="#" className="flex items-center gap-3 bg-indigo-600 text-white px-3 py-2 rounded-md transition-colors">
            <LayoutDashboard size={18} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">
            <FileText size={18} /> Knowledge Base
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">
            <Settings size={18} /> Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 bg-white flex items-center px-8 justify-between">
          <h2 className="text-lg font-semibold text-slate-800">New RFP Pipeline</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">System Status: <span className="text-emerald-500 font-medium">Agent Ready</span></span>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8">
          {/* Input Zone */}
          <div className="border-2 border-slate-300 rounded-xl bg-white p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <FileText size={24} className="text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800">Generate Proposal from RFP</h3>
            </div>
            
            <label className="block text-sm font-medium text-slate-700 mb-2">
              RFP Text
            </label>
            <textarea
              value={rfpText}
              onChange={(e) => setRfpText(e.target.value)}
              placeholder="Paste your RFP requirements here..."
              className="w-full h-32 p-3 border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />

            {error && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Generating...' : 'Generate Proposal'}
            </button>

            {generatedProposal && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-slate-800 mb-2">Generated Proposal:</h4>
                <div className="p-4 bg-slate-50 border border-slate-300 rounded-md text-slate-700 whitespace-pre-wrap text-sm max-h-48 overflow-auto">
                  {generatedProposal}
                </div>
              </div>
            )}
          </div>

          {/* Active Workflows Table */}
          <div className="mt-8">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Active Agent Workflows</h3>
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm">
                    <th className="p-4 font-semibold text-slate-600">Client / Project</th>
                    <th className="p-4 font-semibold text-slate-600">Agent Status</th>
                    <th className="p-4 font-semibold text-slate-600">Est. Value</th>
                    <th className="p-4 font-semibold text-slate-600">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-medium text-slate-800">Acme Corp - Cloud Migration</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                        Retrieving Context (RAG)
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">$125,000</td>
                    <td className="p-4 text-indigo-600 font-medium hover:underline cursor-pointer">View Execution</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-medium text-slate-800">TechLogistics - Security Audit</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-medium border border-emerald-200">
                        <CheckCircle size={12} />
                        Draft Complete
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">$85,000</td>
                    <td className="p-4 text-indigo-600 font-medium hover:underline cursor-pointer">Review Document</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}