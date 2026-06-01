import type { TokenizerAdapter } from '../types.ts'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export const claudeApiTokenizer: TokenizerAdapter = {
  name: 'claude-api',
  async count(text: string): Promise<number> {
    const response = await client.messages.countTokens({
      model: 'claude-opus-4-5',
      messages: [{ role: 'user', content: text }],
    })
    return response.input_tokens
  },
}
