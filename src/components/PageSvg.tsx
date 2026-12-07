import { forwardRef, memo, type ReactNode } from 'react'
import { PAGE_H, PAGE_W } from '../layout'
import { strokePath } from '../ink/geometry'
import type { Barre, BoxCount, Mark, Stroke, TextEntry } from '../types'
import ChordTemplate from './ChordTemplate'
import Marks from './Marks'
import Texts from './Texts'

const Ink = memo(function Ink({ strokes }: { strokes: Stroke[] }) {
  return (
    <g>
      {strokes.map((s) => (
        <path key={s.id} d={strokePath(s)} fill={s.color} />
      ))}
    </g>
  )
})

interface Props {
  boxes: BoxCount
  strokes: Stroke[]
  marks?: Mark[]
  barres?: Barre[]
  texts?: Record<string, TextEntry>
  className?: string
  /** recorte de la hoja a mostrar (por defecto, la hoja entera) */
  viewBox?: string
  children?: ReactNode
}

/** Hoja completa: plantilla + tinta. Se usa en el editor, en las miniaturas y para exportar PNG. */
const PageSvg = forwardRef<SVGSVGElement, Props>(function PageSvg({ boxes, strokes, marks, barres, texts, className, viewBox, children }, ref) {
  return (
    <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox={viewBox ?? `0 0 ${PAGE_W} ${PAGE_H}`} className={className} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <ChordTemplate boxes={boxes} />
      <Marks boxes={boxes} marks={marks ?? []} barres={barres ?? []} />
      <Texts boxes={boxes} texts={texts ?? {}} />
      <Ink strokes={strokes} />
      {children}
    </svg>
  )
})

export default PageSvg
