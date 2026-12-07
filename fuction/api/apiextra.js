// ✨ Comandos nuevos de la V8 que usan la API (api.naufrabot.com)
//   Stickers: /qc · /brat · /bratvid · /stickertexto
//   Grupo:    /ruletasorteo · /compatibilidad · /revisar
//   Consultas: /ruc · /rastreo
//   (antiestafa, flyer, recibo y catálogo son del NaufraBot VIP → ver vip.js)
const axios = require('axios')
const fs = require('fs')
const path = require('path')
const { conExif } = require('./stickerapi.js')

const API = process.env.NAUFRA_API_URL || 'https://api.naufrabot.com' // para pruebas se puede cambiar

// ---------- Nombres de la gente (para el /qc cuando respondes a otro) ----------
const RUTA_NOMBRES = path.join(__dirname, '..', '..', 'settings', 'User', 'nombres_qc.json')
let nombres = {}
try { nombres = JSON.parse(fs.readFileSync(RUTA_NOMBRES, 'utf8')) } catch (e) {}
let guardarPendiente = null
function recordarNombre(jid, nombre) {
  if (!jid || !nombre || nombres[jid] === nombre) return
  nombres[jid] = String(nombre).slice(0, 40)
  if (!guardarPendiente) guardarPendiente = setTimeout(() => {
    guardarPendiente = null
    try { fs.writeFileSync(RUTA_NOMBRES, JSON.stringify(nombres)) } catch (e) {}
  }, 30000)
}
const nombreDe = (jid) => nombres[jid] || ('+' + String(jid).split('@')[0].split(':')[0])

// ---------- Llamadas a la API ----------
async function api(ruta, params, ctx, { cuerpo, json, binario = true } = {}) {
  const op = { params: { ...params, apikey: ctx.NAUFRA_KEY }, timeout: 90000, responseType: binario ? 'arraybuffer' : 'json', maxBodyLength: 15 * 1024 * 1024 }
  try {
    const r = cuerpo ? await axios.post(API + ruta, cuerpo, { ...op, headers: { 'Content-Type': 'application/octet-stream' } })
      : json ? await axios.post(API + ruta, json, op)
      : await axios.get(API + ruta, op)
    return binario ? { buf: Buffer.from(r.data), headers: r.headers } : r.data
  } catch (e) {
    let msg = e.message
    try { const d = e.response.data; msg = (Buffer.isBuffer(d) || d instanceof ArrayBuffer ? JSON.parse(Buffer.from(d).toString()) : d).error || msg } catch (x) {}
    throw new Error(msg)
  }
}

const citado = (info) => info.message?.extendedTextMessage?.contextInfo || {}
const textoDe = (m) => m?.conversation || m?.extendedTextMessage?.text || m?.imageMessage?.caption || m?.videoMessage?.caption || ''
const fotoPerfil = async (naufra, jid) => { try { return await naufra.profilePictureUrl(jid, 'image') } catch (e) { return '' } }
const paquete = (ctx) => ({
  pack: `↧ [🤖] ᴄʀᴇᴀᴅᴀ ᴘᴏʀ:\n• ↳ ${ctx.settingis?.NomeDoBot || 'NaufraBot'}\n—\n↧ [🕵🏻‍♂️] ᴘʀᴏᴘɪᴇᴛᴀʀɪᴏ:\n• ↳ ${ctx.NickDono || ''}`,
  autor: `↧ [👤] ʜᴇᴄʜᴏ ᴘᴏʀ:\n• ↳ ${ctx.pushname}\n—\n• [⛄] mejor bot!`
})
async function mandarSticker(ctx, buf) {
  const { pack, autor } = paquete(ctx)
  await ctx.naufra.sendMessage(ctx.from, { sticker: await conExif(buf, pack, autor) }, { quoted: ctx.info })
}
// Foto o video (enviado con el comando o respondido)
async function mediaDe(ctx, tipos = ['image']) {
  const qm = citado(ctx.info).quotedMessage || {}
  const m = ctx.info.message || {}
  for (const t of tipos) {
    const msg = qm[t + 'Message'] || m[t + 'Message']
    if (msg) return { tipo: t, msg, buf: await ctx.getFileBuffer(msg, t) }
  }
  return null
}
const soloAdmin = (ctx) => {
  if (!ctx.isGroup) { ctx.reply('👥 Este comando solo funciona en grupos.'); return false }
  if (!ctx.isGroupAdmins && !ctx.isOwner) { ctx.reply('👮 Solo los administradores pueden usar este comando.'); return false }
  return true
}

// ================================================================
// COMANDOS
// ================================================================
const C = {}

// 💬 /qc texto  ·  o responde a un mensaje con /qc
C.qc = async (ctx) => {
  const c = citado(ctx.info)
  let texto = ctx.q, autor = ctx.sender, nombre = ctx.pushname
  if (!texto && c.quotedMessage) { texto = textoDe(c.quotedMessage); autor = c.participant || ctx.sender; nombre = autor === ctx.sender ? ctx.pushname : nombreDe(autor) }
  if (!texto) return ctx.reply(`💬 Responde a un mensaje con *${ctx.prefix}qc*\no escribe: *${ctx.prefix}qc tu texto*\n\nAgrega *oscuro* al final para el modo oscuro.`)
  let tema = 'claro'
  if (/\s+oscuro$/i.test(texto) && ctx.q) { tema = 'oscuro'; texto = texto.replace(/\s+oscuro$/i, '') }
  const { buf } = await api('/api/sticker/qc', { texto: texto.slice(0, 600), nombre, avatar: await fotoPerfil(ctx.naufra, autor), tema }, ctx)
  await mandarSticker(ctx, buf)
}

// 💚 /brat texto [verde|blanco|negro|rosa|rojo|azul]   ·   /bratvid texto (animado)
const COLORES_BRAT = ['verde', 'blanco', 'negro', 'rosa', 'rojo', 'azul']
function leerBrat(ctx) {
  let palabras = ctx.args.slice()
  let color = 'verde'
  if (COLORES_BRAT.includes(String(palabras[palabras.length - 1]).toLowerCase())) color = palabras.pop().toLowerCase()
  let texto = palabras.join(' ') || textoDe(citado(ctx.info).quotedMessage)
  return { texto, color }
}
C.brat = async (ctx) => {
  const { texto, color } = leerBrat(ctx)
  if (!texto) return ctx.reply(`💚 Escribe: *${ctx.prefix}brat tu texto*\nColores: ${COLORES_BRAT.join(', ')} (al final)\nAnimado: *${ctx.prefix}bratvid tu texto*`)
  const { buf } = await api('/api/sticker/brat', { texto: texto.slice(0, 120), color }, ctx)
  await mandarSticker(ctx, buf)
}
C.bratvid = async (ctx) => {
  const { texto, color } = leerBrat(ctx)
  if (!texto) return ctx.reply(`💚 Escribe: *${ctx.prefix}bratvid tu texto* y sale palabra por palabra`)
  const { buf } = await api('/api/sticker/bratvid', { texto: texto.slice(0, 160), color }, ctx)
  await mandarSticker(ctx, buf)
}

// 🎬 /stickertexto texto  (respondiendo a un video, GIF o foto)  ·  "arriba" al inicio lo pone arriba
C.stickertexto = async (ctx) => {
  const media = await mediaDe(ctx, ['video', 'image'])
  if (!media) return ctx.reply(`🎬 Responde a un *video* (máx. 8 s), *GIF* o *foto* con:\n*${ctx.prefix}stickertexto tu texto*\n\nPara ponerlo arriba: *${ctx.prefix}stickertexto arriba tu texto*`)
  if (media.tipo === 'video' && Number(media.msg.seconds || 0) > 10) return ctx.reply('🎞️ El video debe durar máximo *10 segundos* (se usan los primeros 8).')
  let args = ctx.args.slice(), posicion = 'abajo'
  if (/^arriba$/i.test(args[0])) { posicion = 'arriba'; args.shift() }
  const { buf } = await api('/api/sticker/videotexto', { texto: args.join(' ').slice(0, 80), posicion }, ctx, { cuerpo: media.buf })
  await mandarSticker(ctx, buf)
}

// 🎡 /ruletasorteo premio  → gira con los miembros del grupo  ·  /ruletasorteo premio | Ana, Luis, Pedro
C.ruletasorteo = async (ctx) => {
  if (!soloAdmin(ctx)) return
  let [premio, lista] = ctx.q.split('|').map(s => (s || '').trim())
  // 1) TODOS los participantes (todo el grupo o tu lista completa, sin límite)
  let todos
  if (lista) {
    todos = lista.split(/[,\n]/).map(s => s.trim()).filter(Boolean).map(n => ({ nombre: n }))
  } else {
    const meta = await ctx.naufra.groupMetadata(ctx.from)
    const bot = [ctx.naufra.user?.id, ctx.naufra.user?.lid].filter(Boolean).map(x => String(x).split(':')[0].split('@')[0])
    todos = meta.participants.filter(p => !bot.includes(String(p.id).split(':')[0].split('@')[0]))
      .map(p => ({ id: p.id, nombre: nombreDe(p.phoneNumber || p.id) }))
  }
  if (todos.length < 2) return ctx.reply(`🎡 *RULETA DE SORTEO*\n\n• *${ctx.prefix}ruletasorteo premio* → sortea entre todo el grupo\n• *${ctx.prefix}ruletasorteo premio | Ana, Luis, Pedro* → con tu lista`)
  // 2) El ganador se elige entre TODOS, con la misma probabilidad para cada uno
  const crypto = require('crypto')
  const ganador = todos[crypto.randomInt(todos.length)]
  // 3) La ruleta solo tiene espacio para 16: el ganador + 15 al azar de los demás
  const resto = todos.filter(p => p !== ganador)
  for (let i = resto.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [resto[i], resto[j]] = [resto[j], resto[i]] }
  const enRueda = resto.slice(0, 15)
  const pos = crypto.randomInt(enRueda.length + 1)
  enRueda.splice(pos, 0, ganador)
  const { buf, headers } = await api('/api/ruleta', { nombres: enRueda.map(p => p.nombre.replace(/[,|]/g, ' ')).join(','), titulo: premio || '', ganador: pos }, ctx)
  // Si la API es antigua y no acepta "ganador", se respeta lo que marque la ruleta
  const i = Number(headers['x-ganador-indice'])
  const g = enRueda[i] || ganador
  const extra = todos.length > 16 ? `\n👥 Sorteado entre ${todos.length.toLocaleString('es-PE')} participantes` : ''
  await ctx.naufra.sendMessage(ctx.from, { video: buf, gifPlayback: true, caption: `🎉 *¡Ganador${premio ? ' de ' + premio : ''}!*\n🏆 ${g.id ? '@' + g.id.split('@')[0] : g.nombre}${extra}`, mentions: g.id ? [g.id] : [] }, { quoted: ctx.info })
}

// 💞 /compatibilidad @persona  ·  /compatibilidad @a @b
C.compatibilidad = async (ctx) => {
  const c = citado(ctx.info)
  const menc = c.mentionedJid || []
  let a = ctx.sender, b
  if (menc.length >= 2) [a, b] = menc
  else if (menc.length === 1) b = menc[0]
  else if (c.participant) b = c.participant
  if (!b) return ctx.reply(`💞 Menciona a alguien: *${ctx.prefix}compatibilidad @persona*\nO a dos: *${ctx.prefix}compatibilidad @uno @otro*`)
  const { buf } = await api('/api/compatibilidad', {
    nombre1: a === ctx.sender ? ctx.pushname : nombreDe(a), nombre2: b === ctx.sender ? ctx.pushname : nombreDe(b),
    avatar1: await fotoPerfil(ctx.naufra, a), avatar2: await fotoPerfil(ctx.naufra, b)
  }, ctx)
  await ctx.naufra.sendMessage(ctx.from, { image: buf, caption: `💞 @${a.split('@')[0]} + @${b.split('@')[0]}`, mentions: [a, b] }, { quoted: ctx.info })
}

// 🛡️ /revisar link  ·  o responde a un mensaje con links
const ICONO = { peligroso: '🚨', sospechoso: '⚠️', seguro: '✅', invalido: '❔' }
function textoRevision(r) {
  return r.resultados.map(x => {
    let t = `${ICONO[x.nivel]} *${x.nivel.toUpperCase()}*\n🔗 ${x.url}`
    if (x.final && x.final !== x.url && !x.final.startsWith(x.url)) t += `\n➡️ Lleva a: ${x.final}`
    if (x.razones.length) t += '\n' + x.razones.map(r => '• ' + r).join('\n')
    else if (x.nivel === 'seguro') t += '\n• No se encontraron señales de estafa'
    return t
  }).join('\n\n')
}
C.revisar = async (ctx) => {
  const texto = ctx.q || textoDe(citado(ctx.info).quotedMessage)
  if (!texto) return ctx.reply(`🛡️ *REVISAR LINK*\nEscribe *${ctx.prefix}revisar link* o responde a un mensaje que tenga links.`)
  const r = await api('/api/link/revisar', { texto }, ctx, { binario: false })
  ctx.reply(`🛡️ *REVISIÓN DE LINKS*\n\n${textoRevision(r)}\n\n_Revisión automática: ante la duda, no pongas tus datos ni pagues._`)
}

// 🛡️ /antiestafa 1/0 → revisa solo cada link que se manda en el grupo
const _vip_antiestafa = async (ctx) => {
  if (!soloAdmin(ctx)) return
  const v = ctx.args[0]
  if (v !== '1' && v !== '0') return ctx.reply(`🛡️ *ANTIESTAFA DE LINKS*\nEl bot revisa cada link que se manda. Si es una página falsa (Yape, bancos, Netflix, Free Fire…) lo borra y avisa.\n\n• *${ctx.prefix}antiestafa 1* → prender\n• *${ctx.prefix}antiestafa 0* → apagar\n\nEstado: *${ctx.dataGp[0].antiestafa ? 'prendido ✅' : 'apagado ❌'}*`)
  ctx.dataGp[0].antiestafa = v === '1'
  ctx.setGp(ctx.dataGp)
  ctx.reply(v === '1' ? '🛡️ Antiestafa *prendido*. Revisaré cada link que se mande en el grupo.' + (ctx.isBotGroupAdmins ? '' : '\n⚠️ Hazme admin para poder borrar los links peligrosos.') : '🛡️ Antiestafa *apagado*.')
}

// Se llama con cada mensaje del grupo (no bloquea)
const yaRevisados = new Map()
async function vigilarLinks(ctx, texto) {
  try {
    if (!ctx.isGroup || !ctx.dataGp?.[0]?.antiestafa || ctx.isGroupAdmins || ctx.info.key.fromMe) return
    if (!/(https?:\/\/|www\.|\b[a-z0-9-]{3,}\.(com|net|org|pe|xyz|top|click|link|ly|me|io|co|site|online|shop|live|info|app|store|vip|icu|cc|tk|lat|fun|buzz)\b)/i.test(texto)) return
    const clave = ctx.from + texto
    if (yaRevisados.has(clave)) return
    yaRevisados.set(clave, Date.now())
    if (yaRevisados.size > 500) for (const [k, t] of yaRevisados) if (Date.now() - t > 3600e3) yaRevisados.delete(k)
    const r = await api('/api/link/revisar', { texto: texto.slice(0, 1500) }, ctx, { binario: false })
    if (r.nivel === 'peligroso') {
      if (ctx.isBotGroupAdmins) await ctx.naufra.sendMessage(ctx.from, { delete: ctx.info.key }).catch(() => {})
      const malo = r.resultados.find(x => x.nivel === 'peligroso')
      await ctx.naufra.sendMessage(ctx.from, { text: `🚨 *LINK PELIGROSO ${ctx.isBotGroupAdmins ? 'BORRADO' : 'DETECTADO'}*\n👤 Enviado por @${ctx.sender.split('@')[0]}\n\n${malo.razones.map(x => '• ' + x).join('\n')}\n\n⚠️ No abran ese link ni pongan sus datos.`, mentions: [ctx.sender] })
    } else if (r.nivel === 'sospechoso') {
      const s = r.resultados.find(x => x.nivel === 'sospechoso')
      await ctx.naufra.sendMessage(ctx.from, { text: `⚠️ *Cuidado con este link*\n${s.razones.map(x => '• ' + x).join('\n')}\n\n_Ábranlo solo si confían en quien lo mandó._` }, { quoted: ctx.info })
    }
  } catch (e) { console.log('[antiestafa]', e.message) }
}

// 📣 /flyer Producto | precio | detalles (separados por ,) | antes   (responde a la foto del producto, opcional)
const _vip_flyer = async (ctx) => {
  const [titulo, precio, detalle, antes] = ctx.q.split('|').map(s => (s || '').trim())
  if (!titulo || !precio) return ctx.reply(`📣 *FLYER DE PRODUCTO*\nResponde a la foto del producto (opcional) con:\n*${ctx.prefix}flyer Producto | precio | detalle 1, detalle 2 | precio antes*\n\nEjemplo:\n*${ctx.prefix}flyer Netflix Premium 1 mes | 15 | Perfil propio, 4K, Garantía | 25*\n\nColores: agrega *#rojo #azul #negro #verde #morado #rosa #naranja #navidad* al final.`)
  let plantilla = 'rojo'
  const m = ctx.q.match(/#(rojo|azul|negro|verde|morado|rosa|naranja|navidad)\b/i)
  if (m) plantilla = m[1].toLowerCase()
  const limpiar = (s) => (s || '').replace(/#\w+/g, '').trim()
  const foto = await mediaDe(ctx, ['image'])
  const negocio = ctx.isGroup ? (await ctx.naufra.groupMetadata(ctx.from).catch(() => ({}))).subject : ctx.pushname
  const params = { titulo: limpiar(titulo), precio: limpiar(precio), detalle: limpiar(detalle).replace(/,/g, '|'), antes: limpiar(antes), negocio, contacto: '+' + ctx.sender.split('@')[0], plantilla }
  const { buf } = await api('/api/flyer', params, ctx, foto ? { cuerpo: foto.buf } : {})
  await ctx.naufra.sendMessage(ctx.from, { image: buf, caption: '📣 ¡Listo! Compártelo en tu estado o grupos.' }, { quoted: ctx.info })
}

// 🧾 /recibo Cliente | Producto:precio; Producto:precio | Yape | N° operación   (pdf al final para PDF)
const _vip_recibo = async (ctx) => {
  let q = ctx.q, pdf = false
  if (/\bpdf\s*$/i.test(q)) { pdf = true; q = q.replace(/\bpdf\s*$/i, '') }
  const [cliente, items, metodo, operacion] = q.split('|').map(s => (s || '').trim())
  if (!items) return ctx.reply(`🧾 *RECIBO DE PAGO*\n*${ctx.prefix}recibo Cliente | Producto:precio; Producto:precio | Método | N° operación*\n\nEjemplo:\n*${ctx.prefix}recibo Marco | Netflix 1 mes:15; Spotify:10 | Yape | 04821937*\n\nAgrega *pdf* al final para recibirlo en PDF.`)
  const negocio = ctx.isGroup ? (await ctx.naufra.groupMetadata(ctx.from).catch(() => ({}))).subject : ctx.pushname
  const { buf } = await api('/api/recibo', { negocio, cliente, items, metodo, operacion, formato: pdf ? 'pdf' : '' }, ctx)
  if (pdf) await ctx.naufra.sendMessage(ctx.from, { document: buf, mimetype: 'application/pdf', fileName: `Recibo ${cliente || ''}.pdf`.replace(/\s+\./, '.') }, { quoted: ctx.info })
  else await ctx.naufra.sendMessage(ctx.from, { image: buf, caption: '🧾 Recibo listo' }, { quoted: ctx.info })
}

// 📋 /crearcatalogo Título | Producto:precio; Producto:precio   (#color al final)
const _vip_crearcatalogo = async (ctx) => {
  let q = ctx.q, plantilla = 'azul'
  const m = q.match(/#(rojo|azul|negro|verde|morado|rosa|naranja|navidad)\b/i)
  if (m) { plantilla = m[1].toLowerCase(); q = q.replace(m[0], '') }
  let [titulo, items] = q.split('|').map(s => (s || '').trim())
  if (!items && titulo && titulo.includes(':')) { items = titulo; titulo = '' }
  if (!items) return ctx.reply(`📋 *CATÁLOGO EN IMAGEN*\n*${ctx.prefix}crearcatalogo Título | Producto:precio; Producto:precio*\n\nEjemplo:\n*${ctx.prefix}crearcatalogo Precios de diciembre | Netflix:15; Spotify:10; Disney+:12; Max:12*\n\nColores: agrega *#azul #rojo #negro #verde #morado #rosa #naranja #navidad*`)
  const negocio = ctx.isGroup ? (await ctx.naufra.groupMetadata(ctx.from).catch(() => ({}))).subject : ctx.pushname
  const { buf } = await api('/api/catalogo', { negocio, titulo, items, contacto: '+' + ctx.sender.split('@')[0], plantilla }, ctx)
  await ctx.naufra.sendMessage(ctx.from, { image: buf, caption: '📋 Catálogo listo' }, { quoted: ctx.info })
}

// 🏢 /ruc 20131312955
C.ruc = async (ctx) => {
  const ruc = (ctx.args[0] || '').replace(/\D/g, '')
  if (!ruc) return ctx.reply(`🏢 Escribe: *${ctx.prefix}ruc 20131312955*`)
  ctx.reply('🔎 Consultando en SUNAT...')
  const d = await api('/api/ruc', { numero: ruc }, ctx, { binario: false })
  const est = /activo/i.test(d.estado || '') ? '🟢' : '🔴'
  const cond = /habido/i.test(d.condicion || '') && !/no habido/i.test(d.condicion || '') ? '🟢' : '🔴'
  ctx.reply(`🏢 *CONSULTA RUC*\n\n🔢 *RUC:* ${d.ruc}\n🏷️ *Razón social:* ${d.razonSocial || '-'}${d.nombreComercial && d.nombreComercial !== '-' ? `\n🛍️ *Nombre comercial:* ${d.nombreComercial}` : ''}\n${est} *Estado:* ${d.estado || '-'}\n${cond} *Condición:* ${d.condicion || '-'}${d.tipo ? `\n📂 *Tipo:* ${d.tipo}` : ''}${d.actividad ? `\n💼 *Actividad:* ${d.actividad}` : ''}${d.direccion ? `\n📍 *Dirección:* ${d.direccion}` : ''}\n\n_Fuente: ${d.fuente}_`)
}

// 📦 /rastreo número
C.rastreo = async (ctx) => {
  const numero = (ctx.args[0] || '').trim()
  if (!numero) return ctx.reply(`📦 Escribe: *${ctx.prefix}rastreo número-de-guía*\nFunciona con Olva, Shalom y más de 3000 empresas.`)
  const d = await api('/api/rastreo', { numero }, ctx, { binario: false })
  if (!d.status) return ctx.reply(`📦 *RASTREO ${numero}*\n\nMira el estado aquí 👇\n${d.enlace}`)
  let t = `📦 *RASTREO ${numero}*${d.empresa ? `\n🚚 *Empresa:* ${d.empresa}` : ''}\n📌 *Estado:* ${d.estado}`
  if (d.ultimo) t += `\n🕒 *Último movimiento:* ${d.ultimo.detalle}${d.ultimo.lugar ? ' — ' + d.ultimo.lugar : ''}${d.ultimo.fecha ? `\n📅 ${String(d.ultimo.fecha).replace('T', ' ').slice(0, 16)}` : ''}`
  if (d.eventos?.length > 1) t += '\n\n*Historial:*\n' + d.eventos.slice(1, 6).map(e => `• ${String(e.fecha || '').slice(0, 10)} ${e.detalle}${e.lugar ? ' — ' + e.lugar : ''}`).join('\n')
  t += `\n\n🔗 ${d.enlace}`
  ctx.reply(t)
}

// Alias
C.compat = C.compatibilidad
C.stxt = C.stickertexto
C.revisarlink = C.revisar
C.rastrear = C.rastreo

const COMANDOS = Object.keys(C)

async function ejecutar(command, ctx) {
  const fn = C[command]
  if (!fn) return false
  const reacciones = { qc: '💬', brat: '💚', bratvid: '💚', stickertexto: '🎬', stxt: '🎬', ruletasorteo: '🎡', compatibilidad: '💞', compat: '💞', flyer: '📣', recibo: '🧾', crearcatalogo: '📋', ruc: '🏢', rastreo: '📦', rastrear: '📦', revisar: '🛡️', revisarlink: '🛡️' }
  if (reacciones[command]) ctx.reagir?.(ctx.from, reacciones[command])
  try { await fn(ctx) }
  catch (e) { console.log(`[${command}]`, e.message); ctx.reply('❌ No pude hacerlo: ' + e.message) }
  return true
}

// 🎰 Video de la tragamonedas para /casino (el resultado ya lo decidió el bot)
async function tragamonedas({ arriba, centro, abajo, apuesta, ganancia, moneda }, NAUFRA_KEY) {
  const r = await api('/api/tragamonedas', { arriba: arriba.join(','), centro: centro.join(','), abajo: abajo.join(','), apuesta, ganancia, moneda }, { NAUFRA_KEY })
  return r.buf
}

module.exports = { ejecutar, COMANDOS, recordarNombre, vigilarLinks, tragamonedas }
