// 🖼️ Mandar varias fotos juntas en un solo ÁLBUM de WhatsApp
const axios = require('axios')

/** imagenes: [Buffer] · la descripción va en la primera foto */
async function enviarAlbum(naufra, jid, imagenes, caption = '', quoted) {
  if (imagenes.length === 1) return naufra.sendMessage(jid, { image: imagenes[0], caption }, { quoted })
  let padre = null
  try { padre = await naufra.sendMessage(jid, { album: { expectedImageCount: imagenes.length, expectedVideoCount: 0 } }, { quoted }) }
  catch (e) { console.log('[album] sin álbum:', e.message) } // versión que no acepta álbumes → fotos normales
  for (let i = 0; i < imagenes.length; i++) {
    const c = { image: imagenes[i], caption: i === 0 ? caption : '' }
    if (padre?.key) c.albumParentKey = padre.key
    await naufra.sendMessage(jid, c, padre ? {} : { quoted: i === 0 ? quoted : undefined }).catch(e => console.log('[album] foto', i, e.message))
  }
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
async function bajarImagen(url) {
  const r = await axios.get(url, { responseType: 'arraybuffer', timeout: 15000, maxContentLength: 8 * 1024 * 1024, headers: { 'User-Agent': UA, Referer: 'https://www.pinterest.com/' }, validateStatus: s => s === 200 })
  if (!/^image\/(jpeg|jpg|png|webp)/i.test(String(r.headers['content-type'] || ''))) throw new Error('no es imagen')
  return Buffer.from(r.data)
}

// /pinterest gatos → 5 imágenes en un álbum
async function pinterest({ naufra, from, info, q, reply, reagir, APINAUFRA, NAUFRA_KEY }, cantidad = 5) {
  if (!q) return reply('❌ Escribe qué quieres buscar\nEj: */pinterest gatos aesthetic*')
  reagir && reagir(from, '📌')
  let urls = []
  try {
    const { data } = await axios.get(`${APINAUFRA}/pinterest-search`, { params: { apikey: NAUFRA_KEY, q, json: 1, t: Date.now() }, timeout: 60000 })
    urls = (data.resultados || []).filter(u => typeof u === 'string')
  } catch (e) { console.log('[pinterest] lista:', e.response?.status || e.message) }
  // Al azar, y se prueban de a 4 hasta tener 5 que carguen bien
  urls = urls.sort(() => Math.random() - 0.5).slice(0, 20)
  const fotos = []
  for (let i = 0; i < urls.length && fotos.length < cantidad; i += 4) {
    const r = await Promise.all(urls.slice(i, i + 4).map(u => bajarImagen(u).catch(() => null)))
    for (const b of r) if (b && fotos.length < cantidad) fotos.push(b)
  }
  if (!fotos.length) {
    // Respaldo: la búsqueda de siempre (1 imagen)
    return naufra.sendMessage(from, { image: { url: `${APINAUFRA}/pinterest-search?apikey=${NAUFRA_KEY}&q=${encodeURIComponent(q)}&t=${Date.now()}` }, caption: `*📌 Resultado para:* ${q}` }, { quoted: info })
  }
  await enviarAlbum(naufra, from, fotos, `*📌 Pinterest:* ${q}`, info)
}

module.exports = { enviarAlbum, pinterest, bajarImagen }
