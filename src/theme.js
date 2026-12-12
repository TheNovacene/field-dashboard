// ── Design tokens: the Novacene family palette ─────────────────────────────
// Paper, ink and line match learning5d and the other family sites. The four
// metric colours are the family strand accents.

export const C = {
  bg:           '#faf8f3',   // paper
  surface:      '#ffffff',
  surfaceHover: '#f4f1ea',
  border:       '#e7e2d7',   // line
  borderLight:  '#d9d2c3',

  amber:        '#8a4fbe',   // primary accent (frameworks)
  amberDim:     '#6d3a9c',
  amberGlow:    '#f0e7f8',

  cyan:         '#1f8a70',   // press
  cyanDim:      '#16634f',

  purple:       '#9d3272',   // glyphonics
  purpleDim:    '#6e2350',

  red:          '#b5483a',
  blue:         '#2e5fc8',   // schools

  text:         '#1d1a2e',   // ink
  textMuted:    '#5d5870',
  textDim:      '#8c8799',
}

export const F = {
  display: "'Fraunces', Georgia, serif",
  body:    "'Inter', system-ui, sans-serif",
  label:   "'Inter', system-ui, sans-serif",
}

export const METRIC_DEFS = [
  { id: 'energy',     symbol: 'E',  label: 'Energy',               colour: C.blue,   dimColour: C.blue      },
  { id: 'coherence',  symbol: 's',  label: 'Symbolic coherence',   colour: C.cyan,   dimColour: C.cyanDim   },
  { id: 'connection', symbol: 'c²', label: 'Relational impedance', colour: C.purple, dimColour: C.purpleDim },
  { id: 'impact',     symbol: 'I',  label: 'Impact',               colour: C.amber,  dimColour: C.amberDim  },
]
