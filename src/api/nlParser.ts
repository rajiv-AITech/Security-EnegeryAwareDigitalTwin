import { callClaude } from './claude'
import type { ParsedAutomation } from '@/types'
const SYS = 'Parse this smart home automation request into JSON only. Fields: name (4 words max), trigger (string), actions (string array max 4). Return raw JSON only, no markdown.'
export async function parseAutomation(desc:string):Promise<ParsedAutomation> {
  const raw   = await callClaude({ system:SYS, messages:[{ role:'user', content:desc }], maxTokens:300 })
  const start = raw.indexOf('{')
  const end   = raw.lastIndexOf('}')+1
  return JSON.parse(start>=0 ? raw.slice(start,end) : raw) as ParsedAutomation
}