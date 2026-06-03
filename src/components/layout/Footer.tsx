import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-surface-50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-semibold text-lg mb-3">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span>NovaSonic</span>
              <span className="text-brand-600">AI</span>
            </div>
            <p className="text-sm text-surface-700">
              Affordable AI API for developers worldwide.
              Run the best models at a fraction of the cost.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-3">Product</h4>
            <div className="flex flex-col gap-2">
              <Link href="/api-docs" className="text-sm text-surface-700 hover:text-brand-600">API Reference</Link>
              <Link href="/api-docs#models" className="text-sm text-surface-700 hover:text-brand-600">Models</Link>
              <Link href="/#pricing" className="text-sm text-surface-700 hover:text-brand-600">Pricing</Link>
              <Link href="/playground" className="text-sm text-surface-700 hover:text-brand-600">Playground</Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-3">Resources</h4>
            <div className="flex flex-col gap-2">
              <Link href="/api-docs" className="text-sm text-surface-700 hover:text-brand-600">Documentation</Link>
              <Link href="/api-docs#quickstart" className="text-sm text-surface-700 hover:text-brand-600">Quickstart</Link>
              <Link href="/api-docs#sdk" className="text-sm text-surface-700 hover:text-brand-600">SDKs</Link>
              <Link href="#" className="text-sm text-surface-700 hover:text-brand-600">Blog</Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-3">Company</h4>
            <div className="flex flex-col gap-2">
              <Link href="#" className="text-sm text-surface-700 hover:text-brand-600">About</Link>
              <Link href="#" className="text-sm text-surface-700 hover:text-brand-600">Privacy Policy</Link>
              <Link href="#" className="text-sm text-surface-700 hover:text-brand-600">Terms of Service</Link>
              <Link href="#" className="text-sm text-surface-700 hover:text-brand-600">Contact</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-surface-200 mt-8 pt-8 text-center">
          <p className="text-xs text-surface-700">
            &copy; {new Date().getFullYear()} NovaSonic AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
