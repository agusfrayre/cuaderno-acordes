import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cellRects } from '../layout'
import type { Song } from '../types'
import PageSvg from './PageSvg'

export interface PracticeChord {
  cell: number
  name: string
}

interface Props {
  song: Song
  chords: PracticeChord[]
  index: number
  onPick: (i: number) => void
  onPrev: () => void
  onNext: () => void
}

/**
 * Panel del modo practica: el acorde actual en grande, la progresion y botones grandes
 * para pasar de acorde sin soltar la guitarra. En pantallas anchas va a la derecha; en
 * angostas, abajo y compacto.
 */
export default function PracticePanel({ song, chords, index, onPick, onPrev, onNext }: Props) {
  if (!chords.length)
    return (
      <aside className="flex shrink-0 flex-col justify-center gap-2 bg-fogon p-6 text-crema lg:w-[376px]">
        <p className="text-xs font-bold tracking-[0.16em] text-arena">MODO PRÁCTICA</p>
        <p className="text-lg font-semibold">Esta hoja todavía no tiene acordes.</p>
        <p className="text-sm text-bruma">Tocá Editar para cargarlos y volvé a Practicar.</p>
      </aside>
    )

  const cur = chords[Math.min(index, chords.length - 1)]
  const next = chords[(index + 1) % chords.length]
  const r = cellRects(song.boxes)[cur.cell]
  // recorte de la hoja: solo el cuadrito del acorde, con su nombre y lo escrito a mano
  const viewBox = `${r.x} ${r.y} ${r.w} ${r.h}`

  return (
    <aside
      aria-label="Modo práctica"
      className="flex shrink-0 gap-4 overflow-y-auto bg-fogon p-4 text-crema max-lg:items-stretch lg:w-[376px] lg:flex-col lg:gap-3.5 lg:p-6"
    >
      <div className="flex shrink-0 flex-col gap-2 max-lg:w-44 lg:gap-3">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-bold tracking-[0.16em] text-arena">AHORA</span>
          <span className="text-[13px] text-bruma">
            {index + 1} de {chords.length}
          </span>
        </div>
        <div className="truncate text-4xl leading-none font-extrabold text-white lg:text-6xl">{cur.name}</div>
        <div className="overflow-hidden rounded-2xl bg-papel p-2 lg:p-3">
          <PageSvg viewBox={viewBox} boxes={song.boxes} strokes={song.strokes} marks={song.marks} barres={song.barres} texts={song.texts} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <span className="text-xs font-bold tracking-[0.16em] text-arena">PROGRESIÓN</span>
        <div className="flex flex-wrap gap-2">
          {chords.map((c, i) => (
            <button
              key={c.cell}
              type="button"
              aria-current={i === index}
              onClick={() => onPick(i)}
              className={`h-12 min-w-14 flex-1 truncate rounded-xl px-2 text-lg ${
                i === index ? 'bg-arena font-extrabold text-fogon' : 'border-[1.5px] border-fogon-3 font-bold text-crema hover:bg-fogon-2'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-1 flex gap-2.5">
          <button
            type="button"
            onClick={onPrev}
            className="flex h-16 w-32 shrink-0 items-center justify-center gap-1.5 rounded-2xl border-[1.5px] border-bruma text-base font-semibold text-crema hover:bg-fogon-2 max-sm:w-24"
          >
            <ChevronLeft size={22} /> Anterior
          </button>
          <button
            type="button"
            onClick={onNext}
            className="flex h-16 min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl bg-coral px-3 text-lg font-extrabold text-[#1b1b1b] hover:brightness-105"
          >
            <span className="truncate">Siguiente: {next.name}</span>
            <ChevronRight size={22} strokeWidth={2.6} className="shrink-0" />
          </button>
        </div>
        <p className="text-[13px] leading-snug text-bruma max-lg:hidden">
          También podés tocar un acorde en la hoja, o usar las flechas del teclado o un pedal para pasar de acorde.
        </p>
      </div>
    </aside>
  )
}
