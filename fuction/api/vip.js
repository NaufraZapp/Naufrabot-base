// 💎 FUNCIONES DEL NAUFRABOT VIP
// Estos comandos existen solo en el NaufraBot VIP oficial. En la base, si alguien los escribe,
// el bot le cuenta qué hacen y dónde conseguir el VIP.
// ✏️ Puedes cambiar los textos o borrar esta sección si no la quieres.

const LINK_VIP = 'https://naufrabot.com'

const VIP = {
  asistenteia: ['🤖 Asistente con IA', 'Mencionas al bot y *Naufrita* te explica cualquier comando o conversa contigo. Le puedes cambiar el nombre.'],
  antiestafa: ['🚨 Antiestafa automático', 'Revisa cada link que mandan en el grupo y avisa al instante si es una estafa o un phishing.'],
  flyer: ['📣 Flyers de productos', 'Crea un flyer profesional de tu producto con precio y foto en segundos, con 8 diseños.'],
  recibo: ['🧾 Recibos y boletas', 'Genera recibos en imagen o PDF para tus clientes desde WhatsApp.'],
  crearcatalogo: ['📋 Catálogo de productos', 'Tu catálogo completo con precios en una sola imagen bonita.'],
  bloquearcmd: ['🔒 Bloquear comandos', 'Los admins eligen qué comandos no responden en su grupo.'],
  wrapped: ['🎁 Wrapped del grupo', 'El resumen del año del grupo: quién habló más, horas activas y más.'],
  setcumple: ['🎂 Cumpleaños', 'El bot saluda a cada miembro en su cumpleaños con su foto y un regalo.'],
  capsula: ['📦 Cápsula del tiempo', 'Un mensaje sellado que se abre solo en el futuro.'],
  recordar: ['⏰ Recordatorios', 'El bot te avisa a la hora que le digas.'],
  programar: ['📢 Mensajes programados', 'Mensajes automáticos diarios o semanales en el grupo.'],
  inactivos: ['👻 Inactivos', 'Mira quién no escribe hace días y sácalos con un comando.'],
  antidelete: ['🗑️ Antieliminar', 'Si alguien borra su mensaje, el bot lo vuelve a mostrar.'],
  aprobar: ['📥 Aprobar solicitudes', 'Acepta de golpe todas las solicitudes para entrar al grupo, o en automático.'],
  antiestados: ['📵 Antiestados', 'Borra los estados que suben al grupo sin permiso.'],
  menurpg: ['🎰 Casino y RPG completo', 'Tragamonedas animada, crash, ruleta, duelos, lotería y más con el mismo dinero.']
}
// Otros nombres que la gente escribe
const ALIAS = { naufrita: 'asistenteia', ia2: 'asistenteia', catalogo: 'crearcatalogo', boleta: 'recibo', cumple: 'setcumple', kickinactivos: 'inactivos', antieliminar: 'antidelete', desbloquearcmd: 'bloquearcmd' }

const COMANDOS = [...Object.keys(VIP), ...Object.keys(ALIAS)]

function aviso(comando, prefijo) {
  const [titulo, desc] = VIP[ALIAS[comando] || comando]
  return `💎 *FUNCIÓN DEL NAUFRABOT VIP*

${titulo}
${desc}

✨ *El VIP trae más de 490 comandos*, entre ellos:
• Asistente con IA que responde al mencionar al bot
• Antiestafa, antieliminar y protección completa del grupo
• Casino animado y RPG con dinero
• Flyers, recibos y catálogos para vender
• Conexión 24/7 sin que tengas que tener nada prendido

🛒 *Consíguelo aquí:* ${LINK_VIP}
ℹ️ Más info: *${prefijo}botcompleto*`
}

// /vip → todo lo que trae el VIP
function resumen(prefijo) {
  return `💎 *NAUFRABOT VIP OFICIAL*

Esta base es gratis 💚. Si quieres el bot completo, el VIP trae:

${Object.values(VIP).map(([t, d]) => `${t}\n> ${d}`).join('\n')}

…y más de 490 comandos en total, actualizaciones constantes y soporte directo.

🛒 *Consíguelo aquí:* ${LINK_VIP}
ℹ️ Precios: *${prefijo}botcompleto*`
}

function menu(prefijo) {
  return Object.entries(VIP).map(([c, [t]]) => `*➢${c}*\n> ➥${t.replace(/^\S+\s/, '')}`).join('\n')
}

module.exports = { COMANDOS, aviso, menu, resumen, LINK_VIP }
