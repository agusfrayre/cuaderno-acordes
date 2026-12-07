import { memo } from 'react'
import {
  CAPO_X, FRETS, MARGIN, NOTES_TOP, PAGE_H, PAGE_W, notesLines, rowOf, STRINGS, STRING_NAMES, TITLE_LABEL_Y, TITLE_LINE_Y,
  cellRects, diagramGeometry, type Rect,
} from '../layout'
import type { BoxCount } from '../types'

// paleta Fogon
const LINE = '#b9ae97'
const INK = '#3e5c67'
const LABEL = '#5e6b6e'
const FONT = "Outfit, system-ui, sans-serif"

function ChordBox({ cell }: { cell: Rect }) {
  const g = diagramGeometry(cell)
  const gridW = g.f * FRETS
  const gridH = g.s * (STRINGS - 1)
  return (
    <g>
      <line x1={g.nameLine.x1} x2={g.nameLine.x2} y1={g.nameLine.y} y2={g.nameLine.y} stroke={LINE} strokeWidth={1.2} strokeDasharray="4 5" />
      {STRING_NAMES.map((n, i) => (
        <text key={n + i} x={g.labelX} y={g.gridY + rowOf(i) * g.s} fontSize={g.s * 0.42} fill={LABEL} textAnchor="middle" dominantBaseline="central" fontFamily={FONT}>
          {n}
        </text>
      ))}
      {/* cuerdas: la de arriba (E grave) mas gruesa */}
      {Array.from({ length: STRINGS }, (_, i) => (
        <line key={'s' + i} x1={g.gridX} x2={g.gridX + gridW} y1={g.gridY + i * g.s} y2={g.gridY + i * g.s} stroke={INK} strokeWidth={1.1 + rowOf(i) * 0.22} />
      ))}
      {Array.from({ length: FRETS + 1 }, (_, i) => (
        <line key={'f' + i} x1={g.gridX + i * g.f} x2={g.gridX + i * g.f} y1={g.gridY} y2={g.gridY + gridH} stroke={INK} strokeWidth={i === 0 ? 6 : 1.4} strokeLinecap="square" />
      ))}
      <rect x={g.fretBox.x} y={g.fretBox.y} width={g.fretBox.w} height={g.fretBox.h} rx={4} fill="none" stroke={LINE} strokeWidth={1} strokeDasharray="3 4" />
      <text x={g.fretBox.x + g.fretBox.w + 6} y={g.fretBox.y + g.fretBox.h / 2} fontSize={10} fill={LABEL} dominantBaseline="central" fontFamily={FONT}>
        traste
      </text>
    </g>
  )
}

function ChordTemplate({ boxes }: { boxes: BoxCount }) {
  const lines = notesLines()
  const capoX = CAPO_X
  return (
    <g>
      <rect width={PAGE_W} height={PAGE_H} fill="#fffdf8" />
      <text x={MARGIN} y={TITLE_LABEL_Y} fontSize={18} fill={LABEL} fontFamily={FONT} letterSpacing={1}>CANCION</text>
      <line x1={MARGIN} x2={capoX - 40} y1={TITLE_LINE_Y} y2={TITLE_LINE_Y} stroke={LINE} strokeWidth={1.5} />
      <text x={capoX} y={TITLE_LABEL_Y} fontSize={18} fill={LABEL} fontFamily={FONT} letterSpacing={1}>CAPO / TONO</text>
      <line x1={capoX} x2={PAGE_W - MARGIN} y1={TITLE_LINE_Y} y2={TITLE_LINE_Y} stroke={LINE} strokeWidth={1.5} />
      {cellRects(boxes).map((c, i) => (
        <ChordBox key={i} cell={c} />
      ))}
      <text x={MARGIN} y={NOTES_TOP + 18} fontSize={18} fill={LABEL} fontFamily={FONT} letterSpacing={1}>NOTAS · RASGUEO · PROGRESION</text>
      {lines.map((y) => (
        <line key={y} x1={MARGIN} x2={PAGE_W - MARGIN} y1={y} y2={y} stroke="#e4dccb" strokeWidth={1.2} />
      ))}
    </g>
  )
}

export default memo(ChordTemplate)
