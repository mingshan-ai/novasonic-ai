const models = [
  {
    name: 'DeepSeek V4 Pro',
    tier: 'High Performance',
    ourPrice: '$0.87',
    competitor: 'GPT-5.4',
    competitorPrice: '$15.00',
    savings: '94%',
    context: '1M',
    bestFor: 'General purpose, code, reasoning',
  },
  {
    name: 'DeepSeek V4 Flash',
    tier: 'Cost-Efficient',
    ourPrice: '$0.28',
    competitor: 'GPT-4o mini',
    competitorPrice: '$0.60',
    savings: '53%',
    context: '1M',
    bestFor: 'High-volume, simple tasks',
  },
  {
    name: 'DeepSeek R1',
    tier: 'Reasoning',
    ourPrice: '$2.19',
    competitor: 'Claude Opus 4.8',
    competitorPrice: '$25.00',
    savings: '91%',
    context: '164K',
    bestFor: 'Complex reasoning, math',
  },
  {
    name: 'Qwen3.5 397B',
    tier: 'Enterprise',
    ourPrice: '$3.60',
    competitor: 'GPT-5.4 Pro',
    competitorPrice: '$180.00',
    savings: '98%',
    context: '128K',
    bestFor: 'Enterprise workloads',
  },
  {
    name: 'MiniMax M3',
    tier: 'Multimodal',
    ourPrice: '$1.20',
    competitor: 'GPT-4o',
    competitorPrice: '$10.00',
    savings: '88%',
    context: '1M',
    bestFor: 'Image, audio, video tasks',
  },
  {
    name: 'DeepSeek V3',
    tier: 'Budget',
    ourPrice: '$0.03',
    competitor: 'GPT-4.1 Nano',
    competitorPrice: '$0.40',
    savings: '93%',
    context: '164K',
    bestFor: 'Prototyping, testing',
  },
];

export default function Comparison() {
  return (
    <section className="py-20 bg-surface-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-surface-900">
            See How Much You Save
          </h2>
          <p className="mt-4 text-lg text-surface-700">
            Output price per million tokens. Actual savings depend on your usage pattern.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-200">
                <th className="text-left py-3 px-4 font-medium text-surface-900">Model</th>
                <th className="text-left py-3 px-4 font-medium text-surface-900">Tier</th>
                <th className="text-right py-3 px-4 font-medium text-surface-900">Our Price</th>
                <th className="text-right py-3 px-4 font-medium text-surface-900">US Competitor</th>
                <th className="text-right py-3 px-4 font-medium text-surface-900">Competitor Price</th>
                <th className="text-right py-3 px-4 font-medium text-green-600">You Save</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m) => (
                <tr key={m.name} className="border-b border-surface-100 hover:bg-white transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-medium text-surface-900">{m.name}</div>
                    <div className="text-xs text-surface-700 mt-0.5">{m.bestFor}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-surface-100 text-surface-700">
                      {m.tier}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-medium text-brand-600">
                    ${m.ourPrice}/1M
                  </td>
                  <td className="py-3 px-4 text-right text-surface-700">
                    {m.competitor}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-surface-700">
                    ${m.competitorPrice}/1M
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-green-50 text-green-700 font-medium">
                      -{m.savings}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
