// 🩹 Parche de Baileys: un mensaje que falla ya no congela al bot.
//
// Cuando el bot se reconecta, WhatsApp le entrega de golpe los mensajes que llegaron mientras
// estaba desconectado. En algunas versiones de Baileys, si UNO falla al descifrarse, la fila
// entera se detiene: el bot sigue "conectado" pero ya no lee nada más.
// Arreglo: si un mensaje falla, se salta ese mensaje y los demás siguen.
// Si tu versión de Baileys ya no tiene ese problema, este archivo no cambia nada.
const fs = require('fs')
const path = require('path')

function carpetaBaileys() {
  const opciones = [
    path.join(__dirname, '..', '..', 'node_modules', 'baileys'),
    path.join(process.cwd(), 'node_modules', 'baileys')
  ]
  return opciones.find(o => fs.existsSync(o)) || opciones[0]
}

function aplicar() {
  const base = carpetaBaileys()
  const archivos = [
    path.join(base, 'lib', 'Socket', 'messages-recv.js'),
    path.join(base, 'lib', 'Utils', 'offline-node-processor.js')
  ]
  const patron = /await\s+nodeProcessor\(node\)(?!\s*\.catch)\s*;?/g
  let cambiados = 0
  for (const f of archivos) {
    try {
      if (!fs.existsSync(f)) continue
      const txt = fs.readFileSync(f, 'utf8')
      if (!patron.test(txt)) continue
      patron.lastIndex = 0
      const errFn = f.endsWith('offline-node-processor.js') ? 'deps.onUnexpectedError' : 'onUnexpectedError'
      const nuevo = txt.replace(patron,
        `await Promise.resolve().then(() => nodeProcessor(node)).catch(err => ${errFn}(err, 'processing offline ' + type + ' (saltado)'));`)
      fs.writeFileSync(f, nuevo)
      cambiados++
    } catch (e) { console.log('[parche-baileys] No se pudo revisar ' + path.basename(f) + ': ' + e.message) }
  }
  if (cambiados) console.log('[parche-baileys] Arreglo aplicado: un mensaje con error ya no congela al bot.')
  return cambiados
}

try { aplicar() } catch (e) { console.log('[parche-baileys]', e.message) }
module.exports = { aplicar, carpetaBaileys }
