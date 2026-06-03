import { Layers, Zap, BarChart3, Shield, Globe, RefreshCw } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Multi-Model Unified API',
    description: 'One API key, one endpoint. Access DeepSeek, Qwen, GLM, MiniMax and more. All through OpenAI-compatible format. Zero code changes required.',
  },
  {
    icon: Zap,
    title: 'Smart Model Routing',
    description: 'Automatically route requests to the optimal model based on task type — code generation, reasoning, translation, or general chat.',
  },
  {
    icon: Globe,
    title: 'Global Edge Network',
    description: 'Deployed on edge infrastructure across NA, EU and Asia. Sub-50ms latency from anywhere in the world.',
  },
  {
    icon: BarChart3,
    title: 'Usage Analytics Dashboard',
    description: 'Real-time token usage tracking, cost breakdowns by model, and spending alerts. Never lose visibility of your AI costs.',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 compliant (in progress). Data encryption in transit and at rest. Your prompt data is never stored or used for training.',
  },
  {
    icon: RefreshCw,
    title: '99.9% Uptime with Auto-Failover',
    description: 'Multi-provider redundancy. If one model goes down, traffic automatically routes to the next best alternative. No manual intervention needed.',
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-surface-900">
            Everything You Need to Ship AI
          </h2>
          <p className="mt-4 text-lg text-surface-700">
            Not just a proxy. A complete AI infrastructure platform for developers who want reliability, speed, and affordability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl border border-surface-200 hover:border-brand-200 hover:shadow-sm transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                <feature.icon className="w-5 h-5 text-brand-600" />
              </div>
              <h3 className="font-semibold text-surface-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-surface-700 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
