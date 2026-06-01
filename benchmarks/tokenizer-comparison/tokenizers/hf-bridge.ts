import type { ChildProcess } from 'node:child_process'
import type { TokenizerAdapter, TokenizerName } from '../types.ts'
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

interface PendingRequest {
  resolve: (count: number) => void
  reject: (error: Error) => void
}

class HFDaemon {
  private process: ChildProcess | null = null
  private pending: PendingRequest[] = []
  private ready = false
  private pythonPath: string

  constructor() {
    this.pythonPath = process.env.PYTHON_PATH
      ?? join(import.meta.dirname, '..', '..', 'venv', 'bin', 'python3')
  }

  start(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.process = spawn(this.pythonPath, [
        join(import.meta.dirname, 'hf_daemon.py'),
      ])

      const rl = createInterface({ input: this.process.stdout! })

      rl.on('line', (line) => {
        const pending = this.pending.shift()
        if (!pending)
          return

        try {
          const response = JSON.parse(line)
          if (response.error) {
            pending.reject(new Error(response.error))
          }
          else {
            pending.resolve(response.count)
          }
        }
        catch (e) {
          pending.reject(new Error(`Failed to parse response: ${line}`))
        }
      })

      this.process.stderr!.on('data', (data) => {
        const msg = data.toString().trim()
        if (msg.includes('daemon started')) {
          this.ready = true
          resolve()
        }
        if (!msg.includes('Token indices sequence length')) {
          console.error(`[hf-daemon] ${msg}`)
        }
      })

      this.process.on('close', (code) => {
        if (!this.ready) {
          reject(new Error(`Daemon exited with code ${code} before ready`))
        }
      })
    })
  }

  count(modelId: string, text: string): Promise<number> {
    return new Promise((resolve, reject) => {
      if (!this.process) {
        reject(new Error('Daemon not started'))
        return
      }

      this.pending.push({ resolve, reject })
      const request = JSON.stringify({ model: modelId, text })
      this.process.stdin!.write(`${request}\n`)
    })
  }

  stop(): void {
    if (this.process) {
      this.process.stdin!.write('{"cmd":"exit"}\n')
      this.process.stdin!.end()
      this.process = null
    }
  }
}

export const daemon = new HFDaemon()

export function createHFTokenizer(modelId: string, name: TokenizerName): TokenizerAdapter {
  return {
    name,
    async count(text: string): Promise<number> {
      return daemon.count(modelId, text)
    },
  }
}
