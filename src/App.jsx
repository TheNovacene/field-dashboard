import { useState, useEffect } from 'react'
import { C, F } from './theme.js'
import IntroPanel from './components/IntroPanel.jsx'
import AnalysisTab from './components/AnalysisTab.jsx'
import ComparisonTab from './components/ComparisonTab.jsx'

const FONTS = import.meta.env.BASE_URL + 'fonts/'
const GLOBAL_CSS = `
  @font-face { font-family: 'Fraunces'; src: url('${FONTS}fraunces-var.woff2') format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; }
  @font-face { font-family: 'Fraunces'; src: url('${FONTS}fraunces-var-italic.woff2') format('woff2'); font-weight: 100 900; font-style: italic; font-display: swap; }
  @font-face { font-family: 'Inter'; src: url('${FONTS}inter-var.woff2') format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; }
  @font-face { font-family: 'Inter'; src: url('${FONTS}inter-var-italic.woff2') format('woff2'); font-weight: 100 900; font-style: italic; font-display: swap; }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background: ${C.bg};
    color: ${C.text};
    font-family: 'Inter', system-ui, sans-serif;
    font-variant-numeric: tabular-nums;
    line-height: 1.5;
  }
  a { color: ${C.amber}; text-decoration: none; }
  a:hover { text-decoration: underline; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: ${C.bg}; }
  ::-webkit-scrollbar-thumb { background: ${C.borderLight}; border-radius: 3px; }
  textarea::placeholder { color: ${C.textDim}; font-style: italic; }
  textarea { caret-color: ${C.amber}; }
  button:focus-visible { outline: 2px solid ${C.amber}; outline-offset: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`

export default function App() {
  const [tab, setTab]       = useState('analysis')
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setTimeout(() => setMounted(true), 60) }, [])

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      {/* ── Header ── */}
      <header style={{
        background: C.surface,
        borderBottom: `1px solid ${C.border}`,
        padding: '20px 32px 16px',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'none' : 'translateY(6px)',
          transition: 'opacity 0.6s, transform 0.6s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href="https://thenovacene.com/" aria-label="The Novacene">
              <img src={import.meta.env.BASE_URL + 'novacene-logo.svg'} alt="The Novacene" style={{ height: 28, display: 'block' }} />
            </a>
            <span style={{ fontFamily: F.display, fontSize: 22, color: C.text, fontWeight: 600 }}>Field</span>
          </div>
          <div style={{
            fontFamily: F.body, fontSize: 10, color: C.textMuted,
            marginTop: 2, letterSpacing: 2.5, textTransform: 'uppercase',
          }}>
            Relational intelligence dashboard  ·  v0.3  ·  early prototype
          </div>
        </div>

        {/* tab bar */}
        <nav style={{
          display: 'flex', background: C.bg, borderRadius: 6,
          padding: 3, border: `1px solid ${C.border}`,
        }}>
          {[['analysis', 'Analysis'], ['compare', 'Compare']].map(([id, lbl]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              fontFamily: F.body, fontSize: 11, padding: '7px 20px',
              borderRadius: 4, border: 'none', cursor: 'pointer',
              background: tab === id ? C.amber : 'transparent',
              color: tab === id ? C.bg : C.textMuted,
              fontWeight: tab === id ? 'bold' : 'normal',
              letterSpacing: 0.5,
              transition: 'all 0.2s',
            }}>
              {lbl}
            </button>
          ))}
        </nav>
      </header>

      {/* ── Body ── */}
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '28px 24px 80px' }}>
        <IntroPanel />

        <div style={{ animation: 'fadeUp 0.4s ease both' }}>
          {tab === 'analysis' && <AnalysisTab />}
          {tab === 'compare'  && <ComparisonTab />}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: `1px solid ${C.border}`, padding: '22px 32px 30px',
        fontFamily: F.body, fontSize: 12, color: C.textMuted, lineHeight: 1.7,
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gap: 8 }}>
          <p><strong style={{ color: C.text }}>Canonical source:</strong> Stevens, K. <em>I = (E · s) / c²: The Law of Mnemonic
            Expansion in a Living Universe.</em> The Novacene Ltd. <a href="https://doi.org/10.5281/zenodo.15763633">DOI
            10.5281/zenodo.15763633</a>. Cite the DOI, not this page.</p>
          <p>A field decentralised, symbolic, and protected. Scores are heuristics, not verdicts. Not a substitute for
            professional safeguarding, legal or clinical advice. <a href="https://github.com/TheNovacene/field-dashboard">Code</a></p>
          <p>© The Novacene Ltd. Verse-ality® is a registered trade mark of The Novacene Ltd (UK00004381891, classes 9, 41 and 42).</p>
        </div>
      </footer>
    </>
  )
}
