'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Zap, Send, Play, Copy } from 'lucide-react';

const demoModels = [
  'deepseek-v4-pro',
  'deepseek-v4-flash',
  'qwen3.5-397b',
  'glm-5-reasoning',
  'minimax-m3',
];

export default function PlaygroundPage() {
  const [model, setModel] = useState('deepseek-v4-flash');
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse('');
    // Simulate API call for demo
    await new Promise(r => setTimeout(r, 1500));
    setResponse(
      'This is a demo response. The AI Playground allows you to test different models in real time.\n\n' +
      'In production, this would connect to the actual model API through our gateway, giving you instant access ' +
      'to all supported AI models at a fraction of the cost of US alternatives.\n\n' +
      'Your API key will be automatically billed based on token usage for the selected model.'
    );
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Top bar */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
              <Zap className="w-5 h-5 text-brand-600" />
              <span>NovaSonic AI</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/api-docs" className="text-sm text-surface-700 hover:text-brand-600">
                API Docs
              </Link>
              <Link href="/dashboard" className="text-sm px-3 py-1.5 rounded-lg bg-brand-600 text-white hover:bg-brand-700">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-surface-900">AI Playground</h1>
          <p className="text-surface-700 mt-1">
            Test different models in real time. No setup required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input */}
          <div className="bg-white rounded-xl border border-surface-200 p-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-surface-900 mb-2">Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-surface-200 text-sm focus:outline-none focus:border-brand-500"
              >
                {demoModels.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-surface-900 mb-2">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt here..."
                rows={8}
                className="w-full px-3 py-2 rounded-lg border border-surface-200 text-sm focus:outline-none focus:border-brand-500 resize-none font-mono"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading || !prompt.trim()}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run
                </>
              )}
            </button>
          </div>

          {/* Output */}
          <div className="bg-white rounded-xl border border-surface-200 p-6">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-surface-900">Response</label>
              {response && (
                <button className="flex items-center gap-1 text-xs text-surface-700 hover:text-brand-600">
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </button>
              )}
            </div>
            <div className="min-h-[200px] rounded-lg border border-surface-200 bg-surface-50 p-4">
              {loading ? (
                <div className="flex items-center justify-center h-full text-surface-400">
                  <div className="w-5 h-5 border-2 border-surface-200 border-t-brand-600 rounded-full animate-spin" />
                </div>
              ) : response ? (
                <p className="text-sm text-surface-700 leading-relaxed whitespace-pre-wrap">
                  {response}
                </p>
              ) : (
                <p className="text-sm text-surface-400 text-center pt-16">
                  Enter a prompt and click Run to see results
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
