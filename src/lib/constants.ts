/* Model definitions and pricing */
export const MODELS = {
  'deepseek-v4-pro': { name: 'DeepSeek V4 Pro', input: 0.43, output: 0.87, context: 1_000_000, provider: 'deepseek' },
  'deepseek-v4-flash': { name: 'DeepSeek V4 Flash', input: 0.14, output: 0.28, context: 1_000_000, provider: 'deepseek' },
  'deepseek-r1': { name: 'DeepSeek R1', input: 0.55, output: 2.19, context: 164_000, provider: 'deepseek' },
  'deepseek-v3': { name: 'DeepSeek V3', input: 0.01, output: 0.03, context: 164_000, provider: 'deepseek' },
  'qwen3.5-397b': { name: 'Qwen3.5 397B', input: 0.60, output: 3.60, context: 128_000, provider: 'qwen' },
  'qwen3.5-flash': { name: 'Qwen3.5 Flash', input: 0.10, output: 0.40, context: 1_000_000, provider: 'qwen' },
  'glm-5-reasoning': { name: 'GLM-5 Reasoning', input: 1.40, output: 4.40, context: 203_000, provider: 'glm' },
  'glm-5': { name: 'GLM-5', input: 1.00, output: 3.20, context: 200_000, provider: 'glm' },
  'minimax-m3': { name: 'MiniMax M3', input: 0.30, output: 1.20, context: 1_000_000, provider: 'minimax' },
  'kimi-k2.5': { name: 'Kimi K2.5', input: 0.60, output: 3.00, context: 256_000, provider: 'kimi' },
} as const;

export type ModelId = keyof typeof MODELS;

/* Pricing tiers */
export const PRICING_TIERS = {
  starter: { tokens: 100_000, monthly: 0, yearly: 0 },
  pro: { tokens: 5_000_000, monthly: 29, yearly: 290 },
  business: { tokens: 25_000_000, monthly: 99, yearly: 990 },
} as const;

/* Competitor pricing for comparison (per 1M output tokens) */
export const COMPETITOR_PRICES = {
  'gpt-5.4': 15.00,
  'gpt-5.4-pro': 180.00,
  'gpt-4o': 10.00,
  'gpt-4o-mini': 0.60,
  'gpt-4.1-nano': 0.40,
  'claude-opus-4.8': 25.00,
  'claude-sonnet-4.6': 15.00,
  'gemini-3.1-pro': 12.00,
  'gemini-3.5-flash': 9.00,
} as const;

/* Calculate cost for token usage */
export function calculateCost(modelId: ModelId, inputTokens: number, outputTokens: number): number {
  const model = MODELS[modelId];
  if (!model) return 0;
  return (inputTokens * model.input + outputTokens * model.output) / 1_000_000;
}

/* Calculate savings vs competitor */
export function calculateSavings(ourPrice: number, competitorPrice: number): number {
  return Math.round((1 - ourPrice / competitorPrice) * 100);
}
