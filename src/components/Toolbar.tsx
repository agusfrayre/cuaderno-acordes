import { useState, type ReactNode } from 'react'
import type { BoxCount } from '../types'
import { ArrowLeft, Copy, Download, Eraser, Hand, Lock, Type, MoreVertical, Pencil, Redo2, SquareX, Undo2, ZoomIn, ZoomOut } from 'lucide-react'

export type Tool = 'pen' | 'eraser' | 'clear' | 'barre' | 'copy'

export const COLORS = [
  { name: 'Negro', value: '#1c1917' },
  { name: 'Azul', value: '#1d4ed8' },
  { name: 'Rojo', value: '#dc2626' },
]
export const SIZES = [
  { name: 'Fino', value: 4 },
  { name: 'Grueso', value: 7 },
]

/** Boton de icono (deshacer, zoom, menu...) */
function Btn(props: { active?: boolean; disabled?: boolean; onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      title={props.label}
      aria-label={props.label}
      aria-pressed={props.active}
      disabled={props.disabled}
      onClick={props.onClick}
      className={`flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl px-2 text-sm transition-colors disabled:opacity-30 ${
        props.active ? 'bg-arena text-fogon' : 'text-crema hover:bg-fogon-2 active:bg-fogon-3'
      }`}
    >
      {props.children}
    </button>
  )
}

/** Herramienta: icono con su nombre abajo (en pantallas chicas solo el icono) */
function ToolBtn(props: { active: boolean; onClick: () => void; label: string; hint: string; children: ReactNode }) {
  return (
    <button
      type="button"
      title={props.hint}
      aria-label={props.hint}
      aria-pressed={props.active}
      onClick={props.onClick}
      className={`flex h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-xl px-2 transition-colors md:w-16 ${
        props.active ? 'bg-arena font-bold text-fogon' : 'font-medium text-crema hover:bg-fogon-2 active:bg-fogon-3'
      }`}
    >
      {props.children}
      <span className="text-[11px] leading-none max-md:hidden">{props.label}</span>
    </button>
  )
}

const BarreIcon = () => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M3 7h18M3 12h18M3 17h18" opacity="0.45" />
    <rect x="10" y="3" width="4" height="18" rx="2" fill="currentColor" />
  </svg>
)

const Sep = () => <div className="mx-1 h-8 w-px bg-fogon-3" />

interface Props {
  title: string
  onTitle: (t: string) => void
  onBack: () => void
  tool: Tool
  setTool: (t: Tool) => void
  color: string
  setColor: (c: string) => void
  size: number
  setSize: (s: number) => void
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
  zoom: number
  /** factor multiplicador; 0 = volver a 100% */
  onZoom: (factor: number) => void
  fingerDraws: boolean
  setFingerDraws: (v: boolean) => void
  toPrint: boolean
  setToPrint: (v: boolean) => void
  boxes: BoxCount
  setBoxes: (n: BoxCount) => void
  onExportPng: () => void
  locked: boolean
  onToggleLock: () => void
}

export default function Toolbar(p: Props) {
  const [menu, setMenu] = useState(false)
  const inkTools = p.tool !== 'eraser' && p.tool !== 'barre' && p.tool !== 'copy'
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-1 bg-fogon px-2 py-2 text-crema shadow-md">
      <Btn label="Volver a canciones" onClick={p.onBack}>
        <ArrowLeft size={22} />
      </Btn>

      {p.locked ? (
        <>
          <div className="truncate px-1 text-lg font-bold text-white max-sm:max-w-40">{p.title || 'Sin titulo'}</div>
          <div className="flex h-8 items-center gap-1.5 rounded-full bg-arena px-3 text-[13px] font-bold text-fogon">
            <Lock size={14} strokeWidth={2.6} />
            <span className="max-sm:hidden">Modo práctica · hoja bloqueada</span>
            <span className="sm:hidden">Práctica</span>
          </div>
        </>
      ) : (
        <>
          <input
            value={p.title}
            onChange={(e) => p.onTitle(e.target.value)}
            placeholder="Titulo"
            aria-label="Titulo de la cancion"
            className="h-11 w-40 min-w-0 rounded-xl bg-fogon-2 px-3 text-base font-semibold text-white placeholder:text-bruma focus:outline-2 focus:outline-arena lg:w-56"
          />
          <Sep />
          <ToolBtn label="Lápiz" hint="Lápiz: escribir o tocar una cuerda para poner un dedo" active={p.tool === 'pen'} onClick={() => p.setTool('pen')}>
            <Pencil size={21} />
          </ToolBtn>
          <ToolBtn label="Goma" hint="Goma" active={p.tool === 'eraser'} onClick={() => p.setTool('eraser')}>
            <Eraser size={21} />
          </ToolBtn>
          <ToolBtn label="Cejilla" hint="Cejilla: toca o arrastra sobre un traste" active={p.tool === 'barre'} onClick={() => p.setTool(p.tool === 'barre' ? 'pen' : 'barre')}>
            <BarreIcon />
          </ToolBtn>
          <ToolBtn label="Copiar" hint="Copiar acorde: toca el acorde y despues donde pegarlo" active={p.tool === 'copy'} onClick={() => p.setTool(p.tool === 'copy' ? 'pen' : 'copy')}>
            <Copy size={20} />
          </ToolBtn>
          <ToolBtn label="Limpiar" hint="Limpiar un acorde: toca el acorde" active={p.tool === 'clear'} onClick={() => p.setTool(p.tool === 'clear' ? 'pen' : 'clear')}>
            <SquareX size={21} />
          </ToolBtn>
          {inkTools && (
            <>
              <Sep />
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={`Tinta ${c.name.toLowerCase()}`}
                  aria-label={`Tinta ${c.name.toLowerCase()}`}
                  aria-pressed={p.color === c.value}
                  onClick={() => p.setColor(c.value)}
                  className="flex h-11 w-11 items-center justify-center"
                >
                  <span
                    className={`block h-7 w-7 rounded-full border-2 ${p.color === c.value ? 'border-fogon ring-2 ring-arena' : 'border-crema/70'}`}
                    style={{ background: c.value }}
                  />
                </button>
              ))}
              {SIZES.map((s) => (
                <Btn key={s.value} label={`Trazo ${s.name.toLowerCase()}`} active={p.size === s.value} onClick={() => p.setSize(s.value)}>
                  <span className="block rounded-full bg-current" style={{ width: s.value * 2.4, height: s.value * 2.4 }} />
                </Btn>
              ))}
            </>
          )}
          <Sep />
          <Btn label="Deshacer" disabled={!p.canUndo} onClick={p.onUndo}>
            <Undo2 size={22} />
          </Btn>
          <Btn label="Rehacer" disabled={!p.canRedo} onClick={p.onRedo}>
            <Redo2 size={22} />
          </Btn>
        </>
      )}

      <div className="ml-auto" />
      <Btn label="Alejar" onClick={() => p.onZoom(1 / 1.25)}>
        <ZoomOut size={22} />
      </Btn>
      <Btn label="Ajustar al ancho" onClick={() => p.onZoom(0)}>
        <span className="w-11 text-center tabular-nums">{Math.round(p.zoom * 100)}%</span>
      </Btn>
      <Btn label="Acercar" onClick={() => p.onZoom(1.25)}>
        <ZoomIn size={22} />
      </Btn>

      {p.locked ? (
        <button
          type="button"
          onClick={p.onToggleLock}
          className="flex h-11 items-center gap-2 rounded-xl border-[1.5px] border-arena px-4 text-[15px] font-semibold text-arena hover:bg-fogon-2"
        >
          <Pencil size={18} /> Editar
        </button>
      ) : (
        <button
          type="button"
          onClick={p.onToggleLock}
          title="Bloquear la hoja y pasar a modo práctica"
          className="flex h-11 items-center gap-2 rounded-xl bg-coral px-4 text-[15px] font-bold text-[#1b1b1b] hover:brightness-105"
        >
          <Lock size={18} strokeWidth={2.4} /> Practicar
        </button>
      )}
      <Btn label="Mas opciones" active={menu} onClick={() => setMenu(!menu)}>
        <MoreVertical size={22} />
      </Btn>

      {menu && (
        <div className="absolute top-full right-2 mt-1 w-72 rounded-2xl bg-fogon p-2 shadow-xl">
          {!p.locked && (
            <>
              <p className="px-3 pt-2 pb-1 text-sm font-semibold">Acordes por hoja</p>
              <div className="mb-2 flex gap-1 px-2">
                {([6, 9, 12, 16] as BoxCount[]).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => p.setBoxes(n)}
                    className={`h-10 flex-1 rounded-lg text-sm ${p.boxes === n ? 'bg-arena font-bold text-fogon' : 'bg-fogon-2 text-crema'}`}
                  >
                    {n === 16 ? '16 (4x4)' : n}
                  </button>
                ))}
              </div>
            </>
          )}
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-fogon-2"
            onClick={() => {
              setMenu(false)
              p.onExportPng()
            }}
          >
            <Download size={20} /> Guardar hoja como imagen
          </button>
          <label className="flex w-full items-center gap-3 rounded-lg px-3 py-3 hover:bg-fogon-2">
            <Type size={20} />
            <span className="flex-1">Pasar a letra de imprenta</span>
            <input type="checkbox" className="h-5 w-5 accent-arena" checked={p.toPrint} onChange={(e) => p.setToPrint(e.target.checked)} />
          </label>
          <p className="px-3 pb-2 text-xs text-bruma">
            Lo que escribas en el titulo, capo, nombre del acorde, traste y notas se convierte en texto (necesita internet). Toca un texto para corregirlo. Sin lapiz: toca el renglon con el dedo y se abre el teclado.
          </p>
          <label className="flex w-full items-center gap-3 rounded-lg px-3 py-3 hover:bg-fogon-2">
            <Hand size={20} />
            <span className="flex-1">Dibujar con el dedo</span>
            <input type="checkbox" className="h-5 w-5 accent-arena" checked={p.fingerDraws} onChange={(e) => p.setFingerDraws(e.target.checked)} />
          </label>
          <p className="px-3 pb-1 text-xs text-bruma">
            Apagado: solo el lapiz escribe y el dedo mueve la hoja. Prendido (ideal en el celular): un dedo escribe y dos dedos mueven / hacen zoom. Tocar una cuerda pone un dedo en los dos modos.
          </p>
        </div>
      )}
    </div>
  )
}
