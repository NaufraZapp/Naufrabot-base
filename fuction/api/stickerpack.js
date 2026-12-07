// 📦 PAQUETES DE STICKERS (se mandan como paquete de WhatsApp: "Añadir a tus stickers")
//
//  /stpack Nombre       → manda tus fotos (varias juntas si quieres) y luego escribe /stpack:
//                         el bot las convierte en un paquete. También sirve con stickers y videos cortos.
//  /buscarpack gatos    → busca paquetes de stickers (Sticker.ly, desde tu API)
//  /descargarpack 1     → descarga el paquete 1 de tu búsqueda (o pega un link de sticker.ly)
//  /modopack pack|sueltos (dueño) → si en tu WhatsApp el paquete no se ve bien, manda los stickers sueltos
const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')
const { spawn } = require('child_process')
const axios = require('axios')

const RAIZ = path.resolve(__dirname, '..', '..')
const API = process.env.NAUFRA_API_URL || 'https://api.naufrabot.com'
const CONFIG = path.join(RAIZ, 'settings', 'stickerpack.json')
const MAX_PACK = 30

const modo = () => { try { return JSON.parse(fs.readFileSync(CONFIG, 'utf8')).modo || 'pack' } catch (e) { return 'pack' } }

// ================================================================ ZIP (sin compresión, como lo hace WhatsApp)
const TABLA_CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } return t })()
function crc32(buf) { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = TABLA_CRC[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0 }
function zip(archivos) { // [{ nombre, datos }]
  const partes = [], central = []
  let offset = 0
  for (const { nombre, datos } of archivos) {
    const n = Buffer.from(nombre, 'utf8'), crc = crc32(datos)
    const loc = Buffer.alloc(30)
    loc.writeUInt32LE(0x04034b50, 0); loc.writeUInt16LE(20, 4); loc.writeUInt16LE(0x0800, 6); loc.writeUInt16LE(0, 8)
    loc.writeUInt16LE(0, 10); loc.writeUInt16LE(0x21, 12); loc.writeUInt32LE(crc, 14)
    loc.writeUInt32LE(datos.length, 18); loc.writeUInt32LE(datos.length, 22); loc.writeUInt16LE(n.length, 26); loc.writeUInt16LE(0, 28)
    partes.push(loc, n, datos)
    const cen = Buffer.alloc(46)
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(0, 10)
    cen.writeUInt16LE(0, 12); cen.writeUInt16LE(0x21, 14); cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(datos.length, 20); cen.writeUInt32LE(datos.length, 24)
    cen.writeUInt16LE(n.length, 28); cen.writeUInt32LE(offset, 42)
    central.push(cen, n)
    offset += 30 + n.length + datos.length
  }
  const cdir = Buffer.concat(central)
  const fin = Buffer.alloc(22)
  fin.writeUInt32LE(0x06054b50, 0); fin.writeUInt16LE(archivos.length, 8); fin.writeUInt16LE(archivos.length, 10)
  fin.writeUInt32LE(cdir.length, 12); fin.writeUInt32LE(offset, 16)
  return Buffer.concat([...partes, cdir, fin])
}

// ================================================================ conversión (ffmpeg)
function ffmpeg(args) {
  return new Promise((ok, mal) => {
    const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', ...args])
    let err = ''
    p.stderr.on('data', d => { err += d })
    p.on('error', mal)
    p.on('close', c => c === 0 ? ok() : mal(new Error('ffmpeg: ' + err.slice(-300))))
  })
}
const esAnimado = (b) => Buffer.isBuffer(b) && b.slice(0, 4).toString() === 'RIFF' && (b.includes(Buffer.from('ANIM')) || b.includes(Buffer.from('ANMF')))
const esWebp = (b) => Buffer.isBuffer(b) && b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP'
const ESCALA = 'scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000'

async function conTemp(entrada, ext, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pack_'))
  try { const i = path.join(dir, 'in.' + ext); fs.writeFileSync(i, entrada); return await fn(i, dir) }
  finally { fs.rmSync(dir, { recursive: true, force: true }) }
}
// Foto o sticker estático → webp 512x512 de menos de 100 KB
async function aEstatico(buf) {
  return conTemp(buf, esWebp(buf) ? 'webp' : 'img', async (i, dir) => {
    let ultimo = null
    for (const q of [80, 60, 45, 30]) {
      const o = path.join(dir, `o${q}.webp`)
      await ffmpeg(['-y', '-i', i, '-vf', ESCALA, '-frames:v', '1', '-c:v', 'libwebp', '-lossless', '0', '-q:v', String(q), o])
      ultimo = fs.readFileSync(o)
      if (ultimo.length <= 100 * 1024) return ultimo
    }
    return ultimo
  })
}
// Video/gif corto → webp animado 512x512 de menos de 500 KB
async function aAnimado(buf) {
  return conTemp(buf, 'mp4', async (i, dir) => {
    let ultimo = null
    for (const [fps, q, seg] of [[15, 50, 8], [12, 35, 7], [10, 25, 6]]) {
      const o = path.join(dir, `o${fps}.webp`)
      await ffmpeg(['-y', '-i', i, '-t', String(seg), '-vf', `fps=${fps},${ESCALA}`, '-c:v', 'libwebp', '-lossless', '0', '-q:v', String(q), '-loop', '0', '-an', o])
      ultimo = fs.readFileSync(o)
      if (ultimo.length <= 500 * 1024) return ultimo
    }
    return ultimo
  })
}
async function miniatura(webpEstatico) { // 252x252 jpg
  return conTemp(webpEstatico, 'webp', async (i, dir) => {
    const o = path.join(dir, 'm.jpg')
    await ffmpeg(['-y', '-f', 'lavfi', '-i', 'color=white:s=252x252', '-i', i, '-filter_complex', '[1:v]scale=252:252:force_original_aspect_ratio=decrease[s];[0:v][s]overlay=(W-w)/2:(H-h)/2', '-frames:v', '1', '-q:v', '4', o])
    return fs.readFileSync(o)
  })
}

// ================================================================ subida cifrada a WhatsApp
async function baileys() { return import('baileys') }
async function subir(naufra, B, datos, tipo, mediaKey) {
  const { cipherKey, iv, macKey } = await B.getMediaKeys(mediaKey, tipo)
  const c = crypto.createCipheriv('aes-256-cbc', cipherKey, iv)
  const enc = Buffer.concat([c.update(datos), c.final()])
  const mac = crypto.createHmac('sha256', macKey).update(iv).update(enc).digest().slice(0, 10)
  const cuerpo = Buffer.concat([enc, mac])
  const fileSha256 = crypto.createHash('sha256').update(datos).digest()
  const fileEncSha256 = crypto.createHash('sha256').update(cuerpo).digest()
  const tmp = path.join(os.tmpdir(), `pack_${crypto.randomBytes(6).toString('hex')}.enc`)
  fs.writeFileSync(tmp, cuerpo)
  try {
    const r = await naufra.waUploadToServer(tmp, { mediaType: tipo, fileEncSha256B64: fileEncSha256.toString('base64'), timeoutMs: 120000 })
    return { directPath: r.directPath, fileSha256, fileEncSha256, fileLength: datos.length }
  } finally { try { fs.unlinkSync(tmp) } catch (e) {} }
}

/**
 * Manda un paquete de stickers.
 * stickers: [Buffer webp 512x512] (todos estáticos o todos animados)
 */
async function enviarPaquete(naufra, jid, { stickers, nombre, autor, descripcion = '', portada }, opciones = {}) {
  const B = await baileys()
  if (!B.MEDIA_PATH_MAP['sticker-pack']) {
    B.MEDIA_PATH_MAP['sticker-pack'] = '/mms/sticker-pack'
    B.MEDIA_PATH_MAP['thumbnail-sticker-pack'] = '/mms/thumbnail-sticker-pack'
  }
  if (!B.MEDIA_HKDF_KEY_MAPPING['sticker-pack']) {
    B.MEDIA_HKDF_KEY_MAPPING['sticker-pack'] = 'Sticker Pack'
    B.MEDIA_HKDF_KEY_MAPPING['thumbnail-sticker-pack'] = 'Sticker Pack Thumbnail'
  }
  const id = B.generateMessageIDV2 ? B.generateMessageIDV2() : crypto.randomBytes(10).toString('hex').toUpperCase()
  const archivos = [], lista = [], vistos = new Set()
  for (const w of stickers.slice(0, MAX_PACK)) {
    const nom = crypto.createHash('sha256').update(w).digest('base64').replace(/\//g, '-') + '.webp'
    if (vistos.has(nom)) continue
    vistos.add(nom)
    archivos.push({ nombre: nom, datos: w })
    lista.push({ fileName: nom, isAnimated: esAnimado(w), emojis: ['✨'], accessibilityLabel: '', isLottie: false, mimetype: 'image/webp' })
  }
  const tray = `${id}.webp`
  const trayBuf = portada || stickers.find(s => !esAnimado(s)) || stickers[0]
  archivos.push({ nombre: tray, datos: trayBuf })
  const paquete = zip(archivos)
  const mediaKey = crypto.randomBytes(32)
  const sub = await subir(naufra, B, paquete, 'sticker-pack', mediaKey)
  const msg = {
    stickerPackId: id, name: nombre.slice(0, 120), publisher: autor.slice(0, 120), packDescription: descripcion.slice(0, 200),
    stickers: lista, fileLength: sub.fileLength, fileSha256: sub.fileSha256, fileEncSha256: sub.fileEncSha256, mediaKey,
    directPath: sub.directPath, mediaKeyTimestamp: Math.floor(Date.now() / 1000), trayIconFileName: tray,
    stickerPackSize: paquete.length, stickerPackOrigin: 2
  }
  // Miniatura (opcional: si falla, el paquete igual se manda)
  try {
    const est = esAnimado(trayBuf) ? stickers.find(s => !esAnimado(s)) : trayBuf
    if (est) {
      const jpg = await miniatura(est)
      const t = await subir(naufra, B, jpg, 'thumbnail-sticker-pack', mediaKey)
      Object.assign(msg, { thumbnailDirectPath: t.directPath, thumbnailSha256: t.fileSha256, thumbnailEncSha256: t.fileEncSha256, thumbnailHeight: 252, thumbnailWidth: 252, imageDataHash: t.fileSha256.toString('base64') })
    }
  } catch (e) { console.log('[stickerpack] miniatura:', e.message) }

  const contenido = { stickerPackMessage: B.proto.Message.StickerPackMessage.fromObject(msg) }
  const m = B.generateWAMessageFromContent(jid, contenido, { userJid: naufra.user.id, quoted: opciones.quoted })
  await naufra.relayMessage(jid, m.message, { messageId: m.key.id })
  return m
}

// Manda el paquete; si está en modo "sueltos" o falla, manda los stickers uno por uno
async function mandar(ctx, stickers, nombre, autor) {
  const { naufra, from, info } = ctx
  const { conExif } = require('./stickerapi.js')
  const conMeta = []
  for (const s of stickers) { try { conMeta.push(await conExif(s, nombre, autor)) } catch (e) { conMeta.push(s) } }
  if (modo() !== 'sueltos') {
    try { await enviarPaquete(naufra, from, { stickers: conMeta, nombre, autor, descripcion: `Hecho con ${ctx.NomeDoBot || 'el bot'}` }, { quoted: info }); return 'pack' }
    catch (e) { console.log('[stickerpack] no se pudo mandar como paquete:', e.message) }
  }
  for (const s of conMeta) {
    await naufra.sendMessage(from, { sticker: s }, { quoted: info }).catch(() => {})
    await new Promise(r => setTimeout(r, 400))
  }
  return 'sueltos'
}

// ================================================================ /stpack: fotos recientes del usuario
const recientes = new Map() // chat|usuario → [{ tipo, media, t }]
const albumes = new Map()   // chat|idDelÁlbum → [{ tipo, media, id, t }]  (para cuando citan un álbum)
const RECIENTE_MS = 10 * 60 * 1000
function desenvolver(m) {
  for (let i = 0; i < 5 && m; i++) {
    const w = m.ephemeralMessage || m.viewOnceMessage || m.viewOnceMessageV2 || m.viewOnceMessageV2Extension || m.documentWithCaptionMessage
    if (!w) break
    m = w.message
  }
  return m
}
function mediaDe(m) {
  m = desenvolver(m)
  if (!m) return null
  if (m.imageMessage) return { tipo: 'image', media: m.imageMessage }
  if (m.stickerMessage) return { tipo: 'sticker', media: m.stickerMessage }
  if (m.videoMessage && Number(m.videoMessage.seconds || 0) <= 10) return { tipo: 'video', media: m.videoMessage }
  return null
}
/** Se llama con cada mensaje: guarda las fotos/stickers/videos cortos que manda cada persona */
function guardarReciente(info, from, sender) {
  try {
    const x = mediaDe(info.message)
    if (!x) return
    // ¿Es parte de un álbum? (WhatsApp manda cada foto unida al mensaje "álbum")
    const padre = info.message?.messageContextInfo?.messageAssociation?.parentMessageKey?.id
    if (padre) {
      const ka = from + '|' + padre
      const la = albumes.get(ka) || []
      if (!la.some(e => e.id === info.key.id) && la.length < MAX_PACK) la.push({ ...x, id: info.key.id, t: Date.now() })
      albumes.set(ka, la)
      if (albumes.size > 1000) albumes.delete(albumes.keys().next().value)
    }
    const k = from + '|' + sender
    const l = (recientes.get(k) || []).filter(e => Date.now() - e.t < RECIENTE_MS)
    if (l.some(e => e.id === info.key.id)) return
    l.push({ ...x, id: info.key.id, t: Date.now() })
    while (l.length > MAX_PACK) l.shift()
    recientes.set(k, l)
    if (recientes.size > 2000) recientes.delete(recientes.keys().next().value)
  } catch (e) {}
}

async function stpack(ctx) {
  const { prefix, reply, from, sender, info } = ctx
  const k = from + '|' + sender
  let items = (recientes.get(k) || []).filter(e => Date.now() - e.t < RECIENTE_MS)
  // También lo que venga en el mismo mensaje o en el mensaje citado
  const propio = mediaDe(info.message)
  const ci = desenvolver(info.message)?.extendedTextMessage?.contextInfo
  const citado = ci?.quotedMessage ? mediaDe(ci.quotedMessage) : null
  // Citaron un ÁLBUM → se usan las fotos de ese álbum (aunque las haya mandado otra persona)
  if (ci?.quotedMessage && desenvolver(ci.quotedMessage)?.albumMessage) {
    const la = albumes.get(from + '|' + ci.stanzaId) || []
    if (la.length) items = la.slice()
  }
  if (propio && !items.some(e => e.id === info.key.id)) items.push({ ...propio, id: info.key.id })
  if (citado && !items.some(e => e.id === ci.stanzaId)) items.push({ ...citado, id: ci.stanzaId })
  if (!items.length) {
    return reply(`📦 *CREAR PAQUETE DE STICKERS*\n\n1️⃣ Manda tus fotos (puedes mandar varias juntas, hasta ${MAX_PACK}). También sirven stickers y videos cortos.\n2️⃣ Luego escribe *${prefix}stpack Nombre del pack*\n\nEl bot te manda todo en un paquete para *Añadir a tus stickers* ✨`)
  }
  recientes.delete(k)
  ctx.reagir && ctx.reagir(from, '📦')
  const estaticos = [], animados = []
  let fallos = 0
  for (const it of items.slice(0, MAX_PACK)) {
    try {
      const buf = await ctx.getFileBuffer(it.media, it.tipo)
      if (it.tipo === 'video') animados.push(await aAnimado(buf))
      else if (it.tipo === 'sticker' && esAnimado(buf)) animados.push(buf)
      else estaticos.push(await aEstatico(buf))
    } catch (e) { fallos++; console.log('[stpack]', e.message) }
  }
  // WhatsApp no deja mezclar animados y normales en un mismo paquete
  const usar = animados.length > estaticos.length ? animados : estaticos
  const fuera = (animados.length > estaticos.length ? estaticos.length : animados.length)
  if (!usar.length) return reply('❌ No pude convertir esas imágenes. Intenta de nuevo.')
  const nombre = (ctx.q || '').trim() || `Pack de ${ctx.pushname || 'stickers'}`
  const forma = await mandar(ctx, usar, nombre.slice(0, 60), ctx.NomeDoBot || 'Bot')
  const avisos = []
  if (fuera) avisos.push(`ℹ️ ${fuera} ${animados.length > estaticos.length ? 'foto(s)' : 'animado(s)'} no entraron: WhatsApp no deja mezclar stickers animados y normales en un paquete.`)
  if (fallos) avisos.push(`⚠️ ${fallos} archivo(s) no se pudieron descargar.`)
  if (forma === 'sueltos' && modo() !== 'sueltos') avisos.push('ℹ️ No se pudo armar el paquete, te los mandé sueltos.')
  if (avisos.length) reply(avisos.join('\n'))
}

// ================================================================ buscar / descargar paquetes
const busquedas = new Map() // chat|usuario → { packs, t }
async function api(ruta, params, key) {
  try {
    const { data } = await axios.get(API + ruta, { params: { ...params, apikey: key }, timeout: 60000 })
    return data
  } catch (e) {
    let msg = e.message
    try { msg = e.response.data.error || msg } catch (x) {}
    throw new Error(msg)
  }
}

async function buscarpack(ctx) {
  const { prefix, reply, q } = ctx
  if (!q) return reply(`🔎 *BUSCAR PAQUETES DE STICKERS*\n*${prefix}buscarpack gatos*\n*${prefix}buscarpack anime*\n\nLuego descárgalo con *${prefix}descargarpack 1*`)
  ctx.reagir && ctx.reagir(ctx.from, '🔎')
  const r = await api('/api/stickerpack/buscar', { q }, ctx.NAUFRA_KEY)
  const packs = (r.packs || []).slice(0, 10)
  if (!packs.length) return reply(`😕 No encontré paquetes de *${q}*. Prueba con otra palabra.`)
  busquedas.set(ctx.from + '|' + ctx.sender, { packs, t: Date.now() })
  const lista = packs.map((p, i) => `*${i + 1}.* ${p.nombre}\n    👤 ${p.autor || '—'} · ${p.cantidad || '?'} stickers${p.animado ? ' · 🎞️ animado' : ''}`).join('\n')
  const texto = `📦 *PAQUETES DE "${q.toUpperCase()}"*\n\n${lista}\n\n⬇️ Descarga uno con *${prefix}descargarpack número*\nEj: *${prefix}descargarpack 1*`
  const portada = packs.find(p => p.portada)?.portada
  if (portada) {
    try { return await ctx.naufra.sendMessage(ctx.from, { image: { url: portada }, caption: texto }, { quoted: ctx.info }) } catch (e) {}
  }
  return reply(texto)
}

async function bajar(url) {
  const r = await axios.get(url, { responseType: 'arraybuffer', timeout: 30000, maxContentLength: 3 * 1024 * 1024, headers: { 'User-Agent': 'Mozilla/5.0' } })
  return Buffer.from(r.data)
}

async function descargarpack(ctx) {
  const { prefix, reply, args } = ctx
  const a = String(args[0] || '').trim()
  if (!a) return reply(`⬇️ *DESCARGAR PAQUETE*\n• Primero busca: *${prefix}buscarpack gatos*\n• Luego: *${prefix}descargarpack 1*\n• O con link: *${prefix}descargarpack https://sticker.ly/s/XXXXXX*`)
  let id = a
  if (/^\d{1,2}$/.test(a)) {
    const b = busquedas.get(ctx.from + '|' + ctx.sender)
    if (!b || Date.now() - b.t > 30 * 60 * 1000) return reply(`🔎 Primero busca un paquete: *${prefix}buscarpack gatos*`)
    const p = b.packs[Number(a) - 1]
    if (!p) return reply(`❌ Ese número no está en la lista (hay ${b.packs.length}).`)
    id = p.id
  }
  ctx.reagir && ctx.reagir(ctx.from, '⬇️')
  const p = await api('/api/stickerpack/pack', { id }, ctx.NAUFRA_KEY)
  const urls = (p.stickers || []).slice(0, MAX_PACK)
  if (!urls.length) return reply('❌ Ese paquete no tiene stickers o ya no existe.')
  // Descarga de a 5
  const bufs = []
  for (let i = 0; i < urls.length; i += 5) {
    const r = await Promise.all(urls.slice(i, i + 5).map(u => bajar(u).catch(() => null)))
    bufs.push(...r.filter(Boolean))
  }
  const listos = []
  for (const b of bufs) {
    try {
      if (esAnimado(b)) { if (b.length <= 1024 * 1024) listos.push(b) }
      else listos.push(esWebp(b) && b.length <= 100 * 1024 ? b : await aEstatico(b))
    } catch (e) {}
  }
  const anim = listos.filter(esAnimado), est = listos.filter(b => !esAnimado(b))
  const usar = anim.length > est.length ? anim : est
  if (!usar.length) return reply('❌ No pude descargar los stickers de ese paquete.')
  await mandar(ctx, usar, String(p.nombre || 'Stickers').slice(0, 60), String(p.autor || ctx.NomeDoBot || 'Sticker.ly').slice(0, 60))
}

async function modopack(ctx) {
  const { reply, args, prefix } = ctx
  if (!ctx.SoDono) return reply('🔒 Solo el dueño del bot.')
  const v = String(args[0] || '').toLowerCase()
  if (!['pack', 'sueltos'].includes(v)) return reply(`📦 *CÓMO SE MANDAN LOS PAQUETES*\nAhora: *${modo()}*\n\n• *${prefix}modopack pack* → como paquete de WhatsApp (Añadir a tus stickers)\n• *${prefix}modopack sueltos* → cada sticker por separado`)
  fs.writeFileSync(CONFIG, JSON.stringify({ modo: v }, null, 2))
  reply(`✅ Ahora los paquetes se mandan *${v === 'pack' ? 'como paquete' : 'sueltos'}*.`)
}

async function comando(command, ctx) {
  try {
    if (['stpack', 'stickerpack', 'crearpack'].includes(command)) return await stpack(ctx)
    if (['buscarpack', 'packsearch', 'buscarstickers'].includes(command)) return await buscarpack(ctx)
    if (['descargarpack', 'bajarpack', 'getpack'].includes(command)) return await descargarpack(ctx)
    if (command === 'modopack') return await modopack(ctx)
  } catch (e) {
    console.log(`[${command}]`, e)
    ctx.reply('❌ No pude hacerlo: ' + e.message)
  }
}

module.exports = { comando, guardarReciente, enviarPaquete, zip, aEstatico, aAnimado, esAnimado }
