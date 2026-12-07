// 📡 Versión de WhatsApp Web que el bot le dice a WhatsApp al conectarse.
//
// WhatsApp rechaza las versiones viejas: la conexión se cierra al instante con 428 / 405,
// el bot "se desvincula solo" y el código de vinculación falla con "Connection Closed".
// Baileys trae una versión fija adentro que con el tiempo queda vieja, y su ayuda
// fetchLatestWaWebVersion() NO avisa cuando falla: devuelve esa versión vieja como si nada.
//
// Aquí se busca la versión real en este orden:
//   1. La que tú fuerces en settings/wa-version.json → { "forzar": [2, 3000, 1234567890] }
//   2. La versión en vivo de web.whatsapp.com (se guarda como "última buena")
//   3. La más nueva entre: última buena guardada, la del repositorio de Baileys y la de respaldo.
const fs = require('fs')
const path = require('path')

const ARCHIVO = path.join(__dirname, '..', 'wa-version.json')
// Respaldo: versión en vivo medida el 24/11/2026 (más nueva que la que trae Baileys rc14).
const RESPALDO = [2, 3000, 1056109635]

const leer = () => { try { return JSON.parse(fs.readFileSync(ARCHIVO, 'utf8')) } catch (e) { return {} } }
const guardar = (d) => { try { fs.mkdirSync(path.dirname(ARCHIVO), { recursive: true }); fs.writeFileSync(ARCHIVO, JSON.stringify(d, null, 2)) } catch (e) {} }
const valida = (v) => Array.isArray(v) && v.length === 3 && v.every(n => Number.isFinite(+n)) && +v[2] > 1000000000
const mayor = (...vs) => vs.filter(valida).map(v => v.map(Number)).sort((a, b) => b[2] - a[2])[0]

async function enVivo() {
  const ctl = typeof AbortController === 'function' ? new AbortController() : null
  const t = ctl && setTimeout(() => ctl.abort(), 8000)
  try {
    const r = await fetch('https://web.whatsapp.com/sw.js', {
      signal: ctl?.signal,
      headers: {
        'sec-fetch-site': 'none',
        'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
      }
    })
    if (!r.ok) throw new Error('HTTP ' + r.status)
    const txt = await r.text()
    const m = txt.match(/\\?"?client_revision\\?"?\s*[:=]\s*(\d{9,})/)
    if (!m) throw new Error('no se encontró client_revision')
    return [2, 3000, +m[1]]
  } finally { if (t) clearTimeout(t) }
}

let _cache = null, _cacheHora = 0
async function obtener(baileys) {
  const d = leer()
  if (valida(d.forzar)) {
    console.log('[versión WA] Usando la versión forzada en settings/wa-version.json: ' + d.forzar.join('.'))
    return d.forzar.map(Number)
  }
  if (_cache && Date.now() - _cacheHora < 30 * 60 * 1000) return _cache
  let viva = null, motivo = ''
  try { viva = await enVivo() } catch (e) { motivo = e.message }
  if (!viva && baileys && typeof baileys.fetchLatestWaWebVersion === 'function') {
    try { const r = await baileys.fetchLatestWaWebVersion({}); if (r && r.isLatest && valida(r.version)) viva = r.version } catch (e) {}
  }
  if (viva) {
    guardar({ ...d, ultima: viva, fecha: new Date().toISOString() })
    _cache = viva; _cacheHora = Date.now()
    console.log('[versión WA] En vivo: ' + viva.join('.'))
    return viva
  }
  let repo = null
  try { const r = await baileys?.fetchLatestBaileysVersion?.(); if (r && r.isLatest) repo = r.version } catch (e) {}
  const v = mayor(d.ultima, repo, RESPALDO)
  console.log('[versión WA] No se pudo leer la versión en vivo (' + (motivo || 'sin respuesta') + '). Usando ' + v.join('.'))
  _cache = v; _cacheHora = Date.now()
  return v
}

module.exports = { obtener, RESPALDO }
