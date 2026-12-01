// Genera los iconos de la app y de las tiendas a partir de store/icon-source.svg usando Chrome headless.
// Uso: node scripts/render-icons.mjs
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const svg = readFileSync('store/icon-source.svg', 'utf8')
const work = resolve(tmpdir(), 'rasgueo-icons')
mkdirSync(work, { recursive: true })

/**
 * size: lado en px. pad: margen (0-1) para iconos maskable. round: esquinas redondeadas con fondo transparente.
 */
function render(out, size, { pad = 0, round = false } = {}) {
  const inner = Math.round(size * (1 - pad * 2))
  const radius = round ? Math.round(size * 0.22) : 0
  const html = `<!doctype html><html><body style="margin:0;background:transparent">
<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;border-radius:${radius}px;overflow:hidden;background:${pad ? '#0f172a' : 'transparent'}">
<div style="width:${inner}px;height:${inner}px">${svg.replace('<svg ', `<svg width="${inner}" height="${inner}" `)}</div></div></body></html>`
  const file = resolve(work, 'icon.html')
  writeFileSync(file, html)
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--default-background-color=00000000',
    `--window-size=${size},${size}`,
    `--screenshot=${resolve(out)}`,
    'file:///' + file.replace(/\\/g, '/'),
  ], { stdio: 'ignore' })
  console.log('ok', out)
}

mkdirSync('store', { recursive: true })
// app (PWA)
render('public/pwa-192.png', 192, { round: true })
render('public/pwa-512.png', 512, { round: true })
// la pua ya queda dentro de la zona segura (circulo del 80%), asi que el maskable va a sangre, sin margen
render('public/pwa-maskable-512.png', 512)
render('public/apple-touch-icon.png', 180)
// tiendas: Google Play pide 512x512; Apple 1024x1024 sin transparencia (ellos redondean)
render('store/play-icon-512.png', 512)
render('store/appstore-icon-1024.png', 1024)
rmSync(work, { recursive: true, force: true })
