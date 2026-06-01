# Multi-Tokenizer Benchmark

This benchmark evaluates TOON's token efficiency across 7 tokenizers from different
model families, addressing the question: **do TOON's efficiency gains generalize
beyond GPT tokenization?**

## Motivation

The original TOON benchmarks used only the GPT `o200k_base` tokenizer. This benchmark
extends the evaluation to 6 additional tokenizers covering different vocabulary sizes
and tokenization algorithms, validating that TOON's efficiency
claims hold across the broader LLM ecosystem.

## Tokenizers

| Tokenizer | Model | Vocabulary | Source |
|-----------|-------|-----------|--------|
| `gpt-o200k` | GPT-4o / GPT-5 | 200k | `gpt-tokenizer` (local) |
| `claude-api` | Claude 3+ (official) | - | Anthropic `count_tokens` API |
| `llama-3.1` | Meta Llama 3.1 8B | 128k | HuggingFace (local daemon) |
| `mistral-7b` | Mistral 7B v0.1 | 32k | HuggingFace (local daemon) |
| `qwen-2.5` | Qwen 2.5 7B | 150k | HuggingFace (local daemon) |
| `gemma-2` | Google Gemma 2 2B | 256k | HuggingFace (local daemon) |
| `phi-3` | Microsoft Phi-3 Mini | 32k | HuggingFace (local daemon) |

## Datasets

| Dataset | Description | Structure | Source |
|---------|-------------|-----------|--------|
| `tabular` | 2000 employee records | Uniform | Synthetic (Faker) |
| `nested` | 500 e-commerce orders | Nested | Synthetic (Faker) |
| `analytics` | 365 days time-series | Uniform | Synthetic (Faker) |
| `github` | 100 GitHub repositories | Uniform | Real-world (GitHub API) |
| `event-logs` | 2000 semi-structured logs | Semi-uniform | Synthetic (Faker) |
| `nested-config` | Deeply nested config | Deep | Synthetic (Faker) |
| `huggingface-datasets` | 100 HuggingFace datasets | Nested | Real-world (HF API) |
| `npm-packages` | 100 NPM packages | Nested | Real-world (NPM registry) |
| `countries` | 195 world countries | Nested | Real-world (REST Countries) |

## Architecture

### TypeScript tokenizers (local)
- `gpt-o200k`: uses `gpt-tokenizer` package directly
- `claude-api`: uses official Anthropic `count_tokens` API (requires `ANTHROPIC_API_KEY`)

### HuggingFace tokenizers (Python daemon)
A single long-running Python process (`hf_daemon.py`) loads all HuggingFace models
once into memory and handles requests via stdin/stdout protocol. This avoids ~6000
cold model loads during bootstrap phase.

```
TypeScript → stdin → hf_daemon.py → stdout → TypeScript
{"model": "meta-llama/Llama-3.1-8B", "text": "..."}
{"model": "meta-llama/Llama-3.1-8B", "count": 42}
```

## Setup

### Requirements
- Node.js >= 18
- Python >= 3.10
- HuggingFace account with access to gated models
- Anthropic API key

### TypeScript dependencies
```bash
cd benchmarks
pnpm install
```

### Python dependencies
```bash
cd benchmarks
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install transformers==5.8.1 torch==2.11.0 sentencepiece==0.2.1 huggingface_hub
```

### Authentication
```bash
# HuggingFace (for LLaMA and Mistral)
huggingface-cli login

# Accept model licenses:
# https://huggingface.co/meta-llama/Llama-3.1-8B
# https://huggingface.co/mistralai/Mistral-7B-v0.1
```

### Environment variables
```bash
cp .env.example .env
# Add your keys:
# ANTHROPIC_API_KEY=sk-ant-...
# PYTHON_PATH=/path/to/venv/bin/python3  (optional, defaults to venv/bin/python3)
```

### Fetch real-world datasets
```bash
pnpm fetch:realworld-datasets
```

## Running

```bash
pnpm benchmark:tokenizers
```

Results are saved to `results/tokenizer-comparison/`.

## Reproducibility

### Environment

| Component | Version |
|-----------|---------|
| Node.js | v24.10.0 |
| Python | 3.14 |
| tiktoken | 1.0.22 |
| gpt-tokenizer | 3.4.0 |
| @anthropic-ai/sdk | latest |
| tsx | 4.21.0 |
| transformers | 5.8.1 |
| torch | 2.11.0 |
| sentencepiece | 0.2.1 |

### Bootstrap parameters

| Parameter | Value |
|-----------|-------|
| N runs | 30 |
| Sample ratio | 50% |
| Confidence interval | 95% |
| Excluded datasets | nested-config (single object) |

## Key Findings

### TOON reduces tokens by 58-62% on uniform/tabular data across all tokenizers

| Tokenizer | JSON-pretty | TOON | Reduction |
|-----------|-------------|------|-----------|
| GPT (o200k) | 127,050 | 49,966 | -61% |
| Claude (API) | 157,061 | 59,073 | -62% |
| LLaMA 3.1 | 127,694 | 50,392 | -61% |
| Mistral 7B | 177,201 | 75,214 | -58% |
| Qwen 2.5 | 141,084 | 63,780 | -55% |
| Gemma 2 | 158,921 | 66,931 | -58% |
| Phi-3 | 177,416 | 75,429 | -57% |

### Claude tokenizes ~20-25% more tokens than GPT

The official Claude API reveals that Claude's tokenizer is more verbose than GPT.
This means TOON's efficiency gains are even more significant for Claude users.

### Bootstrap confirms results are statistically robust

Low standard deviations on uniform datasets (std < 100 on tabular/analytics)
confirm that results are not sensitive to specific data samples.

### TOON is less efficient than JSON-compact on nested/complex data

On nested and semi-uniform datasets, JSON-compact outperforms TOON. This is
consistent across all 7 tokenizers, confirming it is a structural limitation
of TOON rather than a tokenizer artifact.
