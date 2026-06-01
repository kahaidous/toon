import * as fsp from 'node:fs/promises'
import { join } from 'node:path'
import { get_encoding } from 'tiktoken'
import { formatters } from '../src/formatters.ts'
import { ensureDir } from '../src/utils.ts'

// Sample datasets representing different structure types
const SAMPLES = {
  'uniform-tabular': {
    employees: [
      { id: 1, name: 'Alice', department: 'Engineering', salary: 95000 },
      { id: 2, name: 'Bob', department: 'Marketing', salary: 72000 },
      { id: 3, name: 'Charlie', department: 'Finance', salary: 88000 },
    ],
  },
  'deeply-nested': {
    config: {
      database: {
        host: 'db.example.com',
        port: 5432,
        pool: {
          min: 2,
          max: 10,
        },
      },
      auth: {
        provider: 'oauth2',
        scopes: ['read', 'write'],
      },
    },
  },
  'heterogeneous': {
    logs: [
      { timestamp: '2025-01-01T00:00:00Z', level: 'info', message: 'Server started' },
      { timestamp: '2025-01-01T00:01:00Z', level: 'error', message: 'Connection failed', error: { code: 500, retryable: true } },
      { timestamp: '2025-01-01T00:02:00Z', level: 'warn', message: 'High memory usage' },
    ],
  },
}

const FORMATS = ['json-pretty', 'json-compact', 'toon', 'yaml'] as const

// GPT tokenizer segmentation
function segmentGPT(text: string): string[] {
  const encoder = get_encoding('o200k_base')
  const tokens = encoder.encode(text)
  return Array.from(tokens).map((t) => {
    const decoded = new TextDecoder().decode(encoder.decode(new Uint32Array([t])))
    return decoded
  })
}

// Claude tokenizer segmentation
function segmentClaude(text: string): string[] {
  const encoder = get_encoding('cl100k_base')
  const tokens = encoder.encode(text)
  return Array.from(tokens).map((t) => {
    const decoded = new TextDecoder().decode(encoder.decode(new Uint32Array([t])))
    return decoded
  })
}

// Format tokens for display
function formatTokens(tokens: string[]): string {
  return tokens.map(t => `[${t.replace(/\n/g, '\\n')}]`).join(' ')
}

async function runSegmentationAnalysis(): Promise<void> {
  console.warn('Running segmentation analysis...\n')

  const outputDir = join(import.meta.dirname, '..', 'results', 'tokenizer-comparison')
  await ensureDir(outputDir)

  const lines: string[] = [
    '# Tokenizer Segmentation Analysis',
    '',
    'This document shows how different tokenizers segment TOON syntax compared to JSON and YAML.',
    'Each token is shown in brackets: `[token]`',
    '',
  ]

  for (const [sampleName, sampleData] of Object.entries(SAMPLES)) {
    lines.push(`## ${sampleName}`, '')

    for (const format of FORMATS) {
      const formatter = formatters[format]
      if (!formatter)
        continue

      const text = formatter(sampleData)
      const gptTokens = segmentGPT(text)
      const claudeTokens = segmentClaude(text)

      lines.push(`### ${format} (${text.split('\n').length} lines)`, '')
      lines.push('**Raw text:**')
      lines.push('```')
      lines.push(text)
      lines.push('```')
      lines.push('')
      lines.push(`**GPT (o200k) - ${gptTokens.length} tokens:**`)
      lines.push('```')
      lines.push(formatTokens(gptTokens))
      lines.push('```')
      lines.push('')
      lines.push(`**Claude (cl100k) - ${claudeTokens.length} tokens:**`)
      lines.push('```')
      lines.push(formatTokens(claudeTokens))
      lines.push('```')
      lines.push('')

      console.warn(`[${sampleName}] ${format}: GPT=${gptTokens.length} Claude=${claudeTokens.length}`)
    }

    lines.push('---', '')
  }

  const outputPath = join(outputDir, 'segmentation-analysis.md')
  await fsp.writeFile(outputPath, lines.join('\n'))
  console.warn(`\nSegmentation analysis saved to ${outputPath}`)
}

runSegmentationAnalysis().catch(console.error)
