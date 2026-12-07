// 🎨 Stickers con forma, efectos y animados (los hace tu API: api.naufrabot.com)
//   /s -c            → sticker circular (respondiendo a una foto)
//   /s -v -blur      → corazón con desenfoque
//   /formas          → lista de formas y efectos
//   /navidad [texto] → sticker animado con cosas cayendo (nieve, árboles, muñecos…)
const axios = require('axios')
const crypto = require('crypto')
const webp = require('node-webpmux')

const API = process.env.NAUFRA_API_URL || 'https://api.naufrabot.com' // para pruebas se puede cambiar

// Letras y efectos (igual que en la API)
const FORMAS = {
  c: 'círculo', v: 'corazón', s: 'estrella', t: 'triángulo', h: 'hexágono', d: 'diamante', r: 'esquinas redondeadas',
  o: 'octógono', y: 'pentágono', e: 'elipse', z: 'cruz', w: 'onda', f: 'con marco', b: 'con borde blanco',
  m: 'espejado', x: 'expandido (llena todo)', i: 'completo sin recortar'
}
const EFECTOS = {
  blur: 'desenfoque', gris: 'blanco y negro', sepia: 'foto antigua', invertir: 'colores invertidos',
  brillo: 'más brillo', saturar: 'colores más vivos', oscuro: 'más oscuro', pixel: 'pixelado'
}
const ESTILOS = {
  nieve: 'nieve cayendo', arboles: 'arbolitos de Navidad', munecos: 'muñecos de nieve', regalos: 'regalos',
  navidad: 'de todo un poco', corazones: 'corazones', estrellas: 'estrellas'
}

/** ¿El usuario escribió opciones de forma o efecto? (-c, -v, -blur…) */
function tieneOpciones(args) {
  return args.some(a => /^-/.test(a) && (FORMAS[a.slice(1).toLowerCase()] || EFECTOS[a.slice(1).toLowerCase()]))
}

/** Pone nombre de paquete y autor al webp SIN volver a convertirlo (así no se pierde la animación) */
async function conExif(buffer, pack, autor) {
  const img = new webp.Image()
  await img.load(buffer)
  const json = Buffer.from(JSON.stringify({
    'sticker-pack-id': crypto.randomBytes(8).toString('hex'),
    'sticker-pack-name': pack, 'sticker-pack-publisher': autor, emojis: ['🎨']
  }), 'utf8')
  const cab = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00])
  const exif = Buffer.concat([cab, json])
  exif.writeUIntLE(json.length, 14, 4)
  img.exif = exif
  return img.save(null)
}

async function pedir(ruta, imagen, params, apikey) {
  try {
    const r = await axios.post(API + ruta, imagen, {
      params: { ...params, apikey },
      responseType: 'arraybuffer',
      headers: { 'Content-Type': 'application/octet-stream' },
      timeout: 90000,
      maxBodyLength: 12 * 1024 * 1024
    })
    return Buffer.from(r.data)
  } catch (e) {
    let msg = e.message
    try { msg = JSON.parse(Buffer.from(e.response.data).toString()).error || msg } catch (x) {}
    throw new Error(msg)
  }
}

/** /s -c (respondiendo a una foto) */
async function forma({ naufra, from, info, imagen, args, apikey, pack, autor, reply }) {
  const buf = await pedir('/api/sticker/forma', imagen, { opciones: args.join(' ') }, apikey)
  await naufra.sendMessage(from, { sticker: await conExif(buf, pack, autor) }, { quoted: info })
}

/** /navidad [estilo] [texto] */
async function animado({ naufra, from, info, imagen, args, apikey, pack, autor, reply }) {
  let estilo = 'navidad'
  const resto = [...args]
  if (resto[0] && ESTILOS[resto[0].toLowerCase()]) estilo = resto.shift().toLowerCase()
  let forma = ''
  const iForma = resto.findIndex(a => /^-/.test(a) && FORMAS[a.slice(1).toLowerCase()])
  if (iForma >= 0) forma = resto.splice(iForma, 1)[0].slice(1)
  const texto = resto.join(' ').slice(0, 26)
  const buf = await pedir('/api/sticker/animado', imagen, { estilo, texto, forma }, apikey)
  await naufra.sendMessage(from, { sticker: await conExif(buf, pack, autor) }, { quoted: info })
}

function ayudaFormas(prefix) {
  return `🎨 *STICKERS CON FORMA*
Responde a una *foto* con *${prefix}s* y la forma:

✦ *Formas:*
${Object.entries(FORMAS).map(([k, v]) => `• *-${k}* : ${v}`).join('\n')}

✧ *Efectos:*
${Object.entries(EFECTOS).map(([k, v]) => `• *-${k}* : ${v}`).join('\n')}

📌 *Ejemplos:*
• ${prefix}s -c → círculo
• ${prefix}s -v -blur → corazón desenfocado
• ${prefix}s -s -b → estrella con borde blanco
• ${prefix}s -c -gris -b → círculo en blanco y negro con borde

🎄 *Animados:* responde a una foto con
• ${prefix}navidad Feliz Navidad
• ${prefix}navidad nieve · arboles · munecos · regalos · corazones · estrellas
• ${prefix}navidad munecos -c Te quiero → con forma de círculo`
}

module.exports = { tieneOpciones, forma, animado, ayudaFormas, conExif, FORMAS, EFECTOS, ESTILOS }
