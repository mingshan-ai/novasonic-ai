import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "NovaSonic AI — Affordable AI API for Global Developers",
  description: "Access powerful AI models at a fraction of the cost. Multi-model unified API with OpenAI-compatible format. DeepSeek, Qwen, GLM and more at up to 80% less than US alternatives.",
  keywords: "AI API, cheap AI API, OpenAI alternative, DeepSeek API, LLM API, affordable AI models, developer tools",
  openGraph: {
    title: "NovaSonic AI — Affordable AI API",
    description: "Multi-model unified API at up to 80% less than US alternatives. DeepSeek, Qwen, GLM and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
