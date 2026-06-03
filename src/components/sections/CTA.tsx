import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 bg-surface-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white">
          Ready to Cut Your AI Costs?
        </h2>
        <p className="mt-4 text-lg text-surface-400 max-w-xl mx-auto">
          Start building with $5 free credits. No credit card required.
          Switch from OpenAI in under 5 minutes.
        </p>
        <div className="mt-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-500 text-white font-medium hover:bg-brand-600 transition-all text-lg"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
