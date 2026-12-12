import { useState } from 'react'
import { C, F, METRIC_DEFS } from '../theme.js'
import { analyse } from '../utils/analyse.js'
import TextInput from './TextInput.jsx'
import MetricCard from './MetricCard.jsx'
import { MiniBar } from './Primitives.jsx'
import { buildSignature } from '../utils/signature.js'

function EmptyState() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '60px 24px', gap: 16,
    }}>
      <div style={{
        width: 60, height: 60, borderRadius: '50%',
        border: `1px solid ${C.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24, color: C.textDim,
      }}>
        ⊙
      </div>
      <div style={{ fontFamily: F.label, fontSize: 16, color: C.textMuted, textAlign: 'center' }}>
        Enter text above to begin analysis
      </div>
      <div style={{ fontFamily: F.body, fontSize: 11, color: C.textDim, textAlign: 'center', maxWidth: 360 }}>
        Field will compute Energy, Symbolic Coherence, Relational Impedance (c²), and Impact in real time.
      </div>
    </div>
  )
}

export default function AnalysisTab() {
  const [result, setResult]   = useState(null)
  const [error, setError]     = useState(null)
  const [fileName, setFileName] = useState(null)
  const [source, setSource]   = useState('')
  const [showNames, setShowNames] = useState(false)

  const download = async () => {
    const sig = await buildSignature(source, result)
    const blob = new Blob([JSON.stringify(sig, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'field-signature.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const handleAnalyse = (text, name) => {
    const r = analyse(text)
    setShowNames(false)
    setSource(text)
    if (!r) {
      setError('Text is too short to analyse — please provide at least a few sentences.')
      setResult(null)
    } else {
      setResult(r)
      setFileName(name || null)
      setError(null)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <TextInput onAnalyse={handleAnalyse} label="Source Text" />

      {error && (
        <div style={{
          background: C.amberGlow, border: `1px solid ${C.amberDim}`,
          borderRadius: 8, padding: '12px 16px',
          fontFamily: F.body, fontSize: 11, color: C.amber,
        }}>
          {error}
        </div>
      )}

      {result ? (
        <>
          {/* document strip */}
          <div style={{
            background: C.surface, border: `1px solid ${C.border}`,
            borderRadius: 8, padding: '11px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.body, fontSize: 12, color: C.text }}>
                {fileName || 'Pasted text'}
              </div>
              <div style={{ fontFamily: F.body, fontSize: 10, color: C.textMuted, marginTop: 2 }}>
                {result.meta.wordCount.toLocaleString()} words
                &nbsp;·&nbsp; {result.meta.turnCount} turns
                &nbsp;·&nbsp; {result.meta.speakers.length === 1 && result.meta.speakers[0] === 'Unknown'
                  ? 'single voice'
                  : showNames
                  ? result.meta.speakers.join(', ')
                  : `${result.meta.speakers.length} speakers (names hidden)`}
                {result.meta.speakers.some(s => s !== 'Unknown') && (
                  <button onClick={() => setShowNames(v => !v)} style={{
                    marginLeft: 10, background: 'transparent', border: 'none', cursor: 'pointer',
                    fontFamily: F.body, fontSize: 11, color: C.amber, padding: 0,
                  }}>
                    {showNames ? 'Hide names' : 'Show names on this screen'}
                  </button>
                )}
              </div>
            </div>
            <button onClick={download} title="Four measures, the parts of c², counts and a hash of the text. No words, no names." style={{
              fontFamily: F.body, fontSize: 11, color: C.amber, fontWeight: 600,
              background: C.amberGlow, border: `1px solid ${C.amber}55`, borderRadius: 6,
              padding: '6px 12px', cursor: 'pointer',
            }}>
              Download signature
            </button>
          </div>

          {/* metric cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {METRIC_DEFS.map((m, i) => (
              <MetricCard
                key={m.id}
                symbol={m.symbol}
                label={m.label}
                colour={m.colour}
                result={result[m.id]}
                index={i}
              />
            ))}
          </div>

          {/* summary bar */}
          <div style={{
            background: C.surface, border: `1px solid ${C.border}`,
            borderRadius: 8, padding: '14px 18px',
            display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap',
          }}>
            <div style={{ fontFamily: F.label, fontSize: 12, color: C.textMuted, minWidth: 60 }}>
              Summary
            </div>
            {METRIC_DEFS.map(m => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 100 }}>
                <span style={{ fontFamily: F.body, fontSize: 11, color: m.colour, minWidth: 22 }}>{m.symbol}</span>
                <MiniBar value={result[m.id].value} colour={m.colour} />
                <span style={{ fontFamily: F.body, fontSize: 11, color: C.textMuted, minWidth: 28, textAlign: 'right' }}>
                  {(result[m.id].display ?? result[m.id].value).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : !error ? (
        <EmptyState />
      ) : null}
    </div>
  )
}
