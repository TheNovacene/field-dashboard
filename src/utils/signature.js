// A content-free signature of one analysis: the weather, not the words.
//
// It carries the four measures, the parts of c², counts, the engine version
// and a sha256 of the input, so a reading can be checked against the text it
// came from by someone who holds that text. It carries no words and no names.
// assertContentFree() checks that before anything is offered for download.

export const ENGINE_VERSION = 'field-0.3.0'
const FORBIDDEN_KEYS = ['text', 'speaker', 'speakers', 'names', 'quote', 'quotes', 'transcript', 'words', 'concepts']

export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text)
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes)
  return 'sha256:' + [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('')
}

const r4 = x => Math.round(x * 10000) / 10000

export async function buildSignature(text, result, now = new Date()) {
  const p = result.connection.parts
  const sig = {
    generated_at: now.toISOString(),
    engine_version: ENGINE_VERSION,
    model_version: null,
    input_hash: await sha256Hex(text),
    counts: {
      word_count: result.meta.wordCount,
      turn_count: result.meta.turnCount,
      speaker_count: result.meta.speakers.filter(s => s !== 'Unknown').length,
    },
    metrics: {
      E: r4(result.energy.value),
      s: r4(result.coherence.value),
      c2: r4(result.connection.value),
      I: r4(result.impact.display),
    },
    impedance_parts: {
      handovers: p.handovers, taken_up: p.takenUp, uptake: r4(p.uptake),
      misread_markers: p.misreadMarkers, clarity: r4(p.clarity),
      questions: p.questions, unanswered: p.unanswered, unanswered_rate: r4(p.unansweredRate),
    },
  }
  assertContentFree(sig, text, result.meta.speakers)
  return sig
}

export function assertContentFree(sig, text = '', speakers = []) {
  const walk = (o, path) => {
    for (const [k, v] of Object.entries(o ?? {})) {
      if (FORBIDDEN_KEYS.includes(k)) throw new Error(`signature carries content: ${path}${k}`)
      if (v && typeof v === 'object') walk(v, `${path}${k}.`)
      if (typeof v === 'string' && k !== 'input_hash') {
        for (const name of speakers) {
          if (name && name !== 'Unknown' && v.includes(name)) throw new Error(`signature carries a name at ${path}${k}`)
        }
      }
    }
  }
  walk(sig, '')
  const flat = JSON.stringify(sig)
  if (text.length > 40 && flat.includes(text.slice(0, 40))) throw new Error('signature carries the text')
  return true
}
