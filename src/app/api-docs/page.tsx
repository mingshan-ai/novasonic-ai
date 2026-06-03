import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Copy, Check } from 'lucide-react';

const quickstartCode = `curl https://api.novasonic.ai/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer nv-your-api-key" \\
  -d '{
    "model": "deepseek-v4-flash",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ]
  }'`;

const pythonCode = `import openai

client = openai.OpenAI(
    api_key="nv-your-api-key",
    base_url="https://api.novasonic.ai/v1"
)

response = client.chat.completions.create(
    model="deepseek-v4-flash",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ]
)

print(response.choices[0].message.content)`;

const jsCode = `import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'nv-your-api-key',
  baseURL: 'https://api.novasonic.ai/v1'
});

const response = await client.chat.completions.create({
  model: 'deepseek-v4-flash',
  messages: [
    { role: 'user', content: 'Explain quantum computing' }
  ]
});

console.log(response.choices[0].message.content);`;

const models = [
  { name: 'DeepSeek V4 Pro', input: '$0.43', output: '$0.87', context: '1M', bestFor: 'General purpose, complex reasoning, code' },
  { name: 'DeepSeek V4 Flash', input: '$0.14', output: '$0.28', context: '1M', bestFor: 'High-volume, simple tasks, real-time' },
  { name: 'DeepSeek R1', input: '$0.55', output: '$2.19', context: '164K', bestFor: 'Advanced reasoning, math, logic' },
  { name: 'DeepSeek V3', input: '$0.01', output: '$0.03', context: '164K', bestFor: 'Budget, prototyping, batch processing' },
  { name: 'Qwen3.5 397B', input: '$0.60', output: '$3.60', context: '128K', bestFor: 'Enterprise, multilingual, long context' },
  { name: 'Qwen3.5 Flash', input: '$0.10', output: '$0.40', context: '1M', bestFor: 'Fast inference, lightweight tasks' },
  { name: 'GLM-5 Reasoning', input: '$1.40', output: '$4.40', context: '203K', bestFor: 'Complex reasoning, analysis' },
  { name: 'MiniMax M3', input: '$0.30', output: '$1.20', context: '1M', bestFor: 'Multimodal, image, audio, video' },
  { name: 'Kimi K2.5', input: '$0.60', output: '$3.00', context: '256K', bestFor: 'Long context, document analysis' },
  { name: 'GLM-5', input: '$1.00', output: '$3.20', context: '200K', bestFor: 'General purpose, balanced performance' },
];

export default function ApiDocsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-surface-50 border-b border-surface-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-surface-900">API Reference</h1>
            <p className="mt-2 text-surface-700">
              OpenAI-compatible API. Change one URL, save up to 80%.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-surface-700">
              <span className="px-2 py-1 rounded bg-surface-100 font-mono text-xs">
                Base URL: https://api.novasonic.ai/v1
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* Authentication */}
          <section id="auth">
            <h2 className="text-2xl font-bold text-surface-900 mb-4">Authentication</h2>
            <p className="text-surface-700 mb-4">
              Include your API key in the Authorization header of every request.
            </p>
            <pre><code>{`Authorization: Bearer nv-your-api-key`}</code></pre>
            <p className="text-sm text-surface-700 mt-3">
              Get your API key from the <a href="/dashboard" className="text-brand-600 hover:underline">Dashboard</a>.
            </p>
          </section>

          {/* Quickstart */}
          <section id="quickstart">
            <h2 className="text-2xl font-bold text-surface-900 mb-6">Quickstart</h2>

            <h3 className="text-lg font-semibold text-surface-900 mb-3">cURL</h3>
            <pre><code>{quickstartCode}</code></pre>

            <h3 className="text-lg font-semibold text-surface-900 mt-8 mb-3">Python</h3>
            <pre><code>{pythonCode}</code></pre>

            <h3 className="text-lg font-semibold text-surface-900 mt-8 mb-3">JavaScript / TypeScript</h3>
            <pre><code>{jsCode}</code></pre>
          </section>

          {/* Models */}
          <section id="models">
            <h2 className="text-2xl font-bold text-surface-900 mb-6">Available Models</h2>
            <p className="text-surface-700 mb-6">
              All models are accessed through the same /v1/chat/completions endpoint.
              Prices per 1M tokens.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-200">
                    <th className="text-left py-3 px-4 font-medium text-surface-900">Model ID</th>
                    <th className="text-right py-3 px-4 font-medium text-surface-900">Input</th>
                    <th className="text-right py-3 px-4 font-medium text-surface-900">Output</th>
                    <th className="text-right py-3 px-4 font-medium text-surface-900">Context</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-900">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((m) => (
                    <tr key={m.name} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                      <td className="py-3 px-4">
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface-100 text-surface-900">
                          {m.name.toLowerCase().replace(/\s+/g, '-')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono">{m.input}</td>
                      <td className="py-3 px-4 text-right font-mono">{m.output}</td>
                      <td className="py-3 px-4 text-right font-mono">{m.context}</td>
                      <td className="py-3 px-4 text-surface-700">{m.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Migration */}
          <section id="migration">
            <h2 className="text-2xl font-bold text-surface-900 mb-4">Migration from OpenAI</h2>
            <p className="text-surface-700 mb-4">
              Switching from OpenAI takes 2 minutes. Just change two lines:
            </p>
            <div className="bg-surface-50 rounded-xl p-6 font-mono text-sm">
              <div className="text-red-500 line-through mb-1">api_key = &quot;sk-your-openai-key&quot;</div>
              <div className="text-green-600 mb-1">api_key = &quot;nv-your-novasonic-key&quot;</div>
              <div className="text-red-500 line-through mb-1">base_url = &quot;https://api.openai.com/v1&quot;</div>
              <div className="text-green-600">base_url = &quot;https://api.novasonic.ai/v1&quot;</div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
