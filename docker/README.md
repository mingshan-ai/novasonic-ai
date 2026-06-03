# NovaSonic AI — One API Gateway Deployment Guide

## Prerequisites

- Docker & Docker Compose
- Domain: `api.novasonic.ai` pointing to your server
- SSL certificates in `docker/nginx/ssl/`

## Step 1: Configure Environment

```bash
cp .env.example .env
# Edit .env with your actual API keys and passwords
```

## Step 2: Start Services

```bash
cd docker
docker compose up -d
```

## Step 3: Configure One API

1. Open `http://your-server:3000` (One API admin panel)
2. Log in with admin credentials from `.env`
3. Add model channels:

### Add DeepSeek Channel
- Type: `OpenAI`
- Name: `DeepSeek`
- Base URL: `https://api.deepseek.com/v1`
- Key: Your DeepSeek API key
- Models: `deepseek-v4-pro,deepseek-v4-flash,deepseek-r1,deepseek-v3`

### Add Qwen Channel
- Type: `OpenAI`
- Name: `Qwen`
- Base URL: `https://dashscope.aliyuncs.com/compatible-mode/v1`
- Key: Your Qwen API key
- Models: `qwen3.5-397b,qwen3.5-flash`

### Add GLM Channel
- Type: `Custom`
- Name: `GLM`
- Base URL: `https://open.bigmodel.cn/api/paas/v4`
- Key: Your GLM API key
- Models: `glm-5-reasoning,glm-5`

## Step 4: Set Pricing Multipliers

Configure model pricing in One API:
- `deepseek-v4-pro`: 3.0x multiplier
- `deepseek-v4-flash`: 2.0x multiplier
- `qwen3.5-397b`: 2.0x multiplier
- `glm-5-reasoning`: 1.5x multiplier

## Step 5: Generate User API Keys

Create API key format: `nv-` prefix for easy identification.

## Step 6: Verify

```bash
curl https://api.novasonic.ai/v1/chat/completions \
  -H "Authorization: Bearer nv-your-key" \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-v4-flash","messages":[{"role":"user","content":"Hi"}]}'
```
