//Base 100% Editable creditos a Naufrabot — VERSIÓN 8 (Baileys 7.0.2)

//Página oficial naufrabot.com

//Sígueme en todas mis redes para estar informados con las novedades de la base 

// ══════════════════════════════════════════════════════════
// 🗺️  GUÍA RÁPIDA DE ESTE ARCHIVO (index.js)
// ══════════════════════════════════════════════════════════
// Todo el bot vive en este único archivo, ordenado así de arriba a abajo:
//
//   1. MÓDULOS Y CONFIGURACIÓN            -> qué librerías se usan y datos de settings.json
//   2. CONEXIÓN A WHATSAPP (startProo)     -> cómo se conecta el bot (código de vinculación, reconexión)
//   3. EVENTOS DE GRUPO                    -> bienvenida / despedida / nuevo admin
//   4. LECTOR DE MENSAJES (messages.upsert)-> aquí se detectan comandos y variables como "sender", "isGroup", etc.
//   5. COMANDOS (switch/case)              -> cada bloque "case 'nombre':" es UN comando.
//      Están agrupados con banners "📦 COMANDOS: ..." para que los encuentres rápido.
//
// 🎨 PERSONALIZACIÓN RÁPIDA (sin tocar código):
//   - Nombre del bot, prefijo, foto de menú, dueño y API key -> editar settings/settings.json
//   - Mensajes de bienvenida/despedida -> settings/Grupo/Js/bienvenidas.js
//     (o desde WhatsApp con /setbienvenida y /setdespedida, cada grupo el suyo)
//
// ✏️ CÓMO AGREGAR UN COMANDO NUEVO:
//   Copia un bloque como el de "case 'prueba':" (más abajo), cámbiale el nombre y el texto.
//
// ══════════════════════════════════════════════════════════

//Modulos
// 🩹 Un mensaje con error ya no congela al bot (va ANTES de Baileys)
require('./settings/lib/parche-baileys.js')
// 📡 Modo de conexión (web / android / business). Va ANTES de Baileys. Ver /modoconexion
const _conexion = require('./settings/lib/conexion.js')
// 👁️ Vista única: guardado al llegar, /revelar y stickers de vista única
const VU = require('./settings/lib/vistaunica.js')
const vistaUnicaPath = './settings/Grupo/Json/vistaunica.json'
const gruposVistaUnica = () => { try { return JSON.parse(fs.readFileSync(vistaUnicaPath)) } catch { return [] } }
// 📦 Baileys 7.0.2 (paquete "baileys"). Se carga al iniciar (es un módulo ESM) — ver cargarBaileys()
let makeWASocket, DisconnectReason, getAggregateVotesInPollMessage, delay, makeCacheableSignalKeyStore, useMultiFileAuthState,
  generateForwardMessageContent, prepareWAMessageMedia, generateWAMessageFromContent, generateMessageID,
  downloadContentFromMessage, jidDecode, jidNormalizedUser, proto
async function cargarBaileys() {
  if (makeWASocket) return global.__baileys
  const B = global.__baileys || await import('baileys')
  ;({ DisconnectReason, getAggregateVotesInPollMessage, delay, makeCacheableSignalKeyStore, useMultiFileAuthState,
     generateForwardMessageContent, prepareWAMessageMedia, generateWAMessageFromContent, generateMessageID,
     downloadContentFromMessage, jidDecode, jidNormalizedUser, proto } = B)
  makeWASocket = B.default || B.makeWASocket
  global.__baileys = B
  return B
}
const fs = require('fs')
const { Boom } = require('@hapi/boom')
const NodeCache = require("node-cache")
const readline = require("readline")
const PhoneNumber = require('awesome-phonenumber')
const cfonts = require('cfonts');
const fetch = require('node-fetch')
const pino = require('pino')
const util = require("util")
const speed = require("performance-now");
const mimetype = require('mime-types')
const { exec, spawn, execSync } = require("child_process")
let phoneNumber = "5199999999"; // cambiar número
const axios = require("axios")
 const ffmpeg = require('fluent-ffmpeg')
 
 //color
const chalk = require('chalk')
const color = (text, color) => { return !color ? chalk.green(text) : chalk.keyword(color)(text) };
 
 //baner
const banner = cfonts.render("Naufra| Bot| Base", {
  font: 'pallet',
  align: 'center',
  gradient: ["green","blue"]
})
      // FUNCIONES DESCARGA 
const { fetchJson , getBuffer ,fetchBuffer } = require('./fuction/download/gets.js')


const {getExtension, getRandom } =require('./fuction/settings/fuctions.js')

 //Stickers
const { sendVideoAsSticker, sendImageAsSticker } = require('./fuction/sticker/rename.js');
const { sendVideoAsSticker2, sendImageAsSticker2 } = require('./fuction/sticker/rename2.js');
 
 //Grupos js
const { MoneyOfSender, addkoin, delkoin, AddReg, checkOfReg , addLevel, addXp,levelOfsender , xpOfsender ,checkOfRegM ,addkoinM , delkoinM , MoneyOfM,Rxp, addRxp ,addRep , delRep , repUser  } = require('./settings/Grupo/Js/reg.js')
     
           // GAMES
const  { addClaim , checkClaim , timeClaim ,expiredClaim } = require('./Games/Js/claim.js')
const { checkCasino,checkAttp,checkEmoji,checkEve, addClaimTraga, checkClaimTraga, timeClaimTraga, checkRuleta,checkMinar,addCasino,addAttp,addEmoji,addEve,addRuleta ,addMinar,expiredCasino,expiredMinar,expiredAttp,expiredEmoji,expiredEve,expiredRuleta,timeAttp,timeEmoji,timeEve,timeRuleta,timeMinar,timeCasino,expiredDayli,JsonDayli,addDayli,timeDayli,checkDayli,checkPescar,timePescar,addPescar,expiredPescar}
 = require('./Games/Js/mining.js')

      
    // Menu bot js
const Menu = require ('./settings/Bot/Js/menu.js')

// 🎮 Juegos temáticos: Remielle Dan (Zenless Zone Zero) y Dandy's World
//    Todo está en Games/Js/temas.js, zzz.js, dandy.js y Games/Data/
const Temas = require('./Games/Js/temas.js')

 //configurar ggrupos
// 👋 Bienvenidas y despedidas (V6: ahora separadas, ver settings/Grupo/Js/bienvenidas.js)
const Bienvenidas = require('./settings/Grupo/Js/bienvenidas.js')
// ☁️ Sube imágenes a internet para mandarlas a la API (hd, removebg...)
const { subirImagen } = require('./fuction/settings/subirImagen.js')
const antilink = JSON.parse(fs.readFileSync('./settings/Grupo/Json/antilink.json'))
let bngp = JSON.parse(fs.readFileSync('./settings/Grupo/Json/grupo.json'))
const Antipv = JSON.parse(fs.readFileSync('./settings/Grupo/Json/chat.json'))
const registro = JSON.parse(fs.readFileSync('./settings/Grupo/Json/registros.json')) 
// 🔇 Lista de usuarios silenciados por grupo (comando .mute / .desmute)
const muted = JSON.parse(fs.readFileSync('./settings/Grupo/Json/muted.json'))
const Exportion = JSON.parse(fs.readFileSync('./Games/Json/exportion.json'))
const Exportion1 = JSON.parse(fs.readFileSync('./Games/Json/exportion1.json'))
const Cuestions = JSON.parse(fs.readFileSync('./Games/Json/cuestions.json'))
              
   // 𝚃𝙸𝙼𝙴
const moment = require("moment-timezone") 
const time = moment.tz('America/Lima').format('DD/MM HH:mm:ss')
const horap = moment().format('HH')
var timeFt ='𝘽𝙪𝙚𝙣𝙖𝙨 🙋'
if (horap >= '01' && horap <= '05') {
  timeFt = '𝘽𝙪𝙚𝙣𝙤𝙨 𝙙𝙞𝙖𝙨 ✨'
} else if (horap >= '05' && horap <= '12') {
  timeFt = '𝘽𝙪𝙚𝙣𝙤𝙨 𝙙𝙞𝙖𝙨 ☀️'
} else if (horap >= '12' && horap <= '18') {
  timeFt = '𝘽𝙪𝙚𝙣𝙖𝙨 𝙩𝙖𝙧𝙙𝙚𝙨 ⛅'
} else if (horap >= '18' && horap <= '23') {
  timeFt = '𝙗𝙪𝙚𝙣𝙖𝙨 𝙣𝙤𝙘𝙝𝙚𝙨 🌑'
} 



 //Configuraciones 
var { creador, owner, Bot, prefijo, JpgBot, NAUFRA_KEY } = require("./settings/settings.json");
// 🔑 ¿El dueño ya puso su clave de api.naufrabot.com en settings.json?
const tieneApiKey = () => !!NAUFRA_KEY && !/coloca|aqu[ií]|tu clave/i.test(NAUFRA_KEY) && NAUFRA_KEY.trim().length > 3        
let prefixo = prefijo;

const APINAUFRA = process.env.NAUFRA_API_URL || 'https://api.naufrabot.com'




// 🌐 MODO SUB-BOT (lo usa el panel web: panel/panel.js)
// Cuando el panel arranca este bot para un usuario, le pasa su número por
// NAUFRA_NUMERO y recibe el código de vinculación por IPC (process.send).
// Si arrancas el bot normal con "node index.js", nada de esto cambia.
const ES_SUBBOT = !!process.env.NAUFRA_SUBBOT
const avisarPanel = (datos) => { try { if (process.send) process.send(datos) } catch (e) {} }
// El panel puede pedirle al bot que le escriba a su dueño (ej.: "te quedan pocas NaufraCoins")
if (ES_SUBBOT) process.on('message', async (m) => {
  const sock = global.__naufraSock
  if (!m || m.tipo !== 'avisar' || !sock?.user?.id) return
  try { await sock.sendMessage(String(sock.user.id).replace(/:\d+@/, '@'), { text: String(m.texto || '') }) } catch (e) {}
})

const useMobile = process.argv.includes("--mobile")

function getGroupAdmins(participants) {
admins = []
for (let i of participants) {
if(i.admin == 'admin') admins.push(i.id)
if(i.admin == 'superadmin') admins.push(i.id)
}
return admins
}
// 🗂️ Caché de datos de grupos (se borra sola a los 5 min y cada vez que alguien
// entra, sale o cambia de admin). En la V5 nunca se borraba: si hacías admin al
// bot, seguía diciendo "el bot debe ser admin" hasta reiniciar.
const groupCache = new Map();
const CACHE_TTL = 5 * 60 * 1000
const cacheGet = (jid) => {
  const c = groupCache.get(jid)
  if (!c) return null
  if (Date.now() - c.t > CACHE_TTL) { groupCache.delete(jid); return null }
  return c.data
}
const cacheSet = (jid, data) => groupCache.set(jid, { data, t: Date.now() })
// ══════════════════════════════════════════════════════════
// 🔌 CONEXIÓN A WHATSAPP
// ══════════════════════════════════════════════════════════
// Número para el código de vinculación (se pregunta una sola vez)
let numeroVincular = null
let reintentos = 0
let reconexionProgramada = null
const esperar = (ms) => new Promise(r => setTimeout(r, ms))

function programarReconexion(ms, motivo) {
  if (reconexionProgramada) return
  console.log(chalk.yellow(`⚠️ ${motivo}. Reconectando en ${Math.round(ms / 1000)} s...`))
  reconexionProgramada = setTimeout(() => {
    reconexionProgramada = null
    startProo().catch(e => { console.log(chalk.red('❌ No se pudo reconectar: ' + e.message)); programarReconexion(10000, 'Reintento') })
  }, ms)
}

async function preguntarNumero() {
  if (numeroVincular) return numeroVincular
  let number
  if (process.env.NAUFRA_NUMERO) {
    number = String(process.env.NAUFRA_NUMERO) // Sub-bot: el número viene del panel web
  } else {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    number = await new Promise((resolve) => rl.question(chalk.cyan("📱 Escribe tu número de WhatsApp con código de país (solo números, ej: 51966255000): "), resolve))
    rl.close()
  }
  number = String(number).replace(/[^0-9]/g, "").replace(/^00/, "")
  if (number.length < 8 || number.startsWith('0')) {
    console.log(chalk.red("❌ Número inválido. Escríbelo con el código de país, sin + ni espacios."))
    return preguntarNumero()
  }
  numeroVincular = number
  return number
}

// 🔢 Pide el código de vinculación cuando la conexión ya está lista (antes se pedía muy pronto y fallaba)
async function pedirCodigo(Naufra) {
  const number = await preguntarNumero()
  await esperar(3000)
  for (let intento = 1; intento <= 3; intento++) {
    if (Naufra.authState.creds.registered || global.__sockVivo !== Naufra) return
    try {
      console.log(chalk.yellow("⌛ Solicitando código de vinculación..."))
      let code = await Naufra.requestPairingCode(number)
      code = code?.match(/.{1,4}/g)?.join('-') || code
      console.log(chalk.bgGreen.black(" ✅ CÓDIGO DE VINCULACIÓN: "), chalk.white.bold(code))
      console.log(chalk.gray("En tu teléfono: WhatsApp → Dispositivos vinculados → Vincular un dispositivo → Vincular con el número de teléfono."))
      avisarPanel({ tipo: 'codigo', codigo: code })
      return
    } catch (err) {
      console.error(chalk.red(`❌ Error al generar el código (intento ${intento}/3):`), err.message)
      if (intento === 3) avisarPanel({ tipo: 'error', mensaje: err.message })
      await esperar(5000)
    }
  }
}

// ══════════════════════════════════════════════════════════
// 🔌 CONEXIÓN A WHATSAPP
// ══════════════════════════════════════════════════════════
async function startProo() {
  const B = await cargarBaileys()
  if (!global.__bannerMostrado) {
    global.__bannerMostrado = true
    console.log(banner.string);
    console.log(chalk.cyanBright("🔥 NaufraBot Base V8"));
  }

  // Estado de sesión (la carpeta "session" NUNCA se borra sola)
  const { state, saveCreds } = await useMultiFileAuthState("./session");
  // Versión real de WhatsApp Web (si es vieja, WhatsApp rechaza la conexión y no sale el código)
  const version = await require('./settings/lib/version-wa.js').obtener(B)
  const yaVinculado = !!state.creds?.registered
  // Para vincular se usa la identidad estándar; ya vinculado, el modo de /modoconexion
  const navegador = yaVinculado ? _conexion.navegador(B) : ['Ubuntu', 'Chrome', '120.0.0']
  console.log(chalk.cyan(`📡 Conexión: ${_conexion.texto()} · Baileys ${_conexion.info.version || "?"} · WhatsApp Web ${version.join('.')}`));
  const msgRetryCounterCache = global.__retryCache || (global.__retryCache = new NodeCache());

  // Crear socket
  const Naufra = makeWASocket({
    version,
    logger: pino({ level: "silent" }),
    browser: navegador,
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "fatal" }))
    },
    markOnlineOnConnect: false,           // el teléfono del bot sigue recibiendo notificaciones
    generateHighQualityLinkPreview: true,
    msgRetryCounterCache,
    syncFullHistory: false,
    shouldSyncHistoryMessage: () => false, // no descargar el historial viejo al conectar
    shouldIgnoreJid: (jid) => String(jid || '').endsWith('@newsletter'),
    cachedGroupMetadata: async (jid) => cacheGet(jid) || undefined,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 60000,
    keepAliveIntervalMs: 30000,
  });

  // 🛡️ Una sola conexión a la vez: si había otra abierta, se cierra
  try {
    if (global.__sockVivo && global.__sockVivo !== Naufra) {
      global.__sockVivo.ev.removeAllListeners()
      global.__sockVivo.end(undefined)
    }
  } catch (e) {}
  global.__sockVivo = Naufra

  if (!yaVinculado) pedirCodigo(Naufra).catch(e => console.log(chalk.red('❌ ' + e.message)))

  // 🔄 Monitorear el estado de conexión
  Naufra.ev.on("connection.update", async (update) => {
    if (global.__sockVivo !== Naufra) return // evento de una conexión vieja
    const { connection, lastDisconnect } = update;

    if (connection === "close") {
      const reason = new Boom(lastDisconnect?.error)?.output?.statusCode;
      console.log(chalk.magenta("🩺 Motivo del corte -> código:"), reason, chalk.magenta("| mensaje:"), lastDisconnect?.error?.message)
      if (reason === DisconnectReason.loggedOut) {
        console.log(chalk.red("❌ WhatsApp cerró la sesión. Para vincular de nuevo: apaga el bot, borra la carpeta 'session' y vuelve a prender."));
        // Sub-bot: el usuario quitó el dispositivo vinculado → avisamos al panel y salimos
        if (ES_SUBBOT) { avisarPanel({ tipo: 'cerrada' }); setTimeout(() => process.exit(3), 500) }
        return
      }
      avisarPanel({ tipo: 'reconectando', codigo: reason })
      if (reason === DisconnectReason.connectionReplaced) return programarReconexion(60000, 'Otra copia del bot abrió este mismo número. Apaga la otra copia')
      if (reason === 429) return programarReconexion(60000, 'WhatsApp pidió esperar (429)')
      if (reason === DisconnectReason.restartRequired) return programarReconexion(500, 'WhatsApp pidió reiniciar la conexión')
      reintentos++
      programarReconexion(Math.min(2000 * 2 ** Math.min(reintentos - 1, 5), 60000), `Conexión cerrada (código ${reason || '?'})`)
    } else if (connection === "connecting") {
      console.log(chalk.yellow("⌛ Conectando con WhatsApp..."))
    } else if (connection === "open") {
      reintentos = 0
      console.log(chalk.greenBright("✅ Conectado exitosamente"));
      avisarPanel({ tipo: 'conectado', id: Naufra.user?.id, nombre: Naufra.user?.name || '' })
      exec("rm -rf tmp && mkdir tmp");
    }
  });

  // Guardar credenciales cuando se actualicen
  global.__naufraSock = Naufra   // para los avisos del panel
  Naufra.ev.on("creds.update", saveCreds);



    
               // 𝙲𝙾𝙽𝙴𝚇𝙸𝙾𝙽 
        // 𝙱𝙸𝙴𝙽𝚅𝙴𝙽𝙸𝙳𝙰 𝚈 𝙳𝙴𝚂𝙿𝙴𝙳𝙸𝙳𝙰 
// ══════════════════════════════════════════════════════════
// 👋 EVENTOS DE GRUPO — BIENVENIDA Y DESPEDIDA
// ══════════════════════════════════════════════════════════
Naufra.ev.on("group-participants.update", async (anu) => {
  // Alguien entró / salió / cambió de admin: borramos la caché para tener datos frescos
  const metadataVieja = cacheGet(anu.id)
  groupCache.delete(anu.id)
  try {
    await Bienvenidas.manejarEvento(Naufra, anu, metadataVieja)
  } catch (e) {
    console.log('Error: %s', color(String(e), "red"))
  }
})

// Si cambian nombre, descripción o ajustes del grupo, también se refresca la caché
Naufra.ev.on("groups.update", (updates) => {
  for (const u of updates || []) if (u?.id) groupCache.delete(u.id)
})



// ══════════════════════════════════════════════════════════
// 📩 LECTOR DE MENSAJES — aquí se detectan los comandos
// ══════════════════════════════════════════════════════════
Naufra.ev.on('messages.upsert', async m => {
 try {
 const info = m.messages[0]
 // 👁️ WhatsApp avisó de una vista única pero no mandó el contenido (bot en modo Web)
 if (!info.message) { if (info.key?.isViewOnce) VU.marcarNoEntregada(info); return }
 if (info.key && info.key.remoteJid == "status@broadcast") return
 // 👁️ Si el grupo tiene activado /x9visuunica, la vista única se guarda apenas llega (24 h)
 try { if (VU.detectar(info.message) && gruposVistaUnica().includes(info.key.remoteJid)) VU.guardar(Naufra, info).catch(() => {}) } catch (e) {}
 const altpdf = Object.keys(info.message)
 const type = altpdf[0] == "senderKeyDistributionMessage" ? altpdf[1] == "messageContextInfo" ? altpdf[2] : altpdf[1] : altpdf[0]
const content = JSON.stringify(info.message)
const from = info.key.remoteJid
// 🔊 Sticker con sonido: si esta persona usó /stickersonido y ahora manda el audio, se arma el sticker
try {
  const _sson = require('./settings/lib/stickersonido.js')
  if (_sson.hayPendiente(from, info.key.participant || from) && await _sson.alRecibir(Naufra, info, from)) return
} catch (e) { console.log('[stickersonido]', e.message) }
 var body = (type === 'conversation') ? info.message.conversation : (type == 'imageMessage') ? info.message.imageMessage.caption : (type == 'videoMessage') ? info.message.videoMessage.caption : (type == 'extendedTextMessage') ? info.message.extendedTextMessage.text : (type == 'buttonsResponseMessage') ? info.message.buttonsResponseMessage.selectedButtonId : (type == 'listResponseMessage') ? info.message.listResponseMessage.singleSelectReply.selectedRowId : (type == 'templateButtonReplyMessage') ? info.message.templateButtonReplyMessage.selectedId : ''

const budy = (type === 'conversation') ? info.message.conversation : (type === 'extendedTextMessage') ? info.message.extendedTextMessage.text : ''

var pes = (type === 'conversation' && info.message.conversation) ? info.message.conversation : (type == 'imageMessage') && info.message.imageMessage.caption ? info.message.imageMessage.caption : (type == 'videoMessage') && info.message.videoMessage.caption ? info.message.videoMessage.caption : (type == 'extendedTextMessage') && info.message.extendedTextMessage.text ? info.message.extendedTextMessage.text : ''

const numerodono = [
  `${owner}`
];
// 🌐 Sub-bot: quien conectó su WhatsApp por la página es dueño de SU bot
if (ES_SUBBOT && Naufra.user) {
  for (const j of [Naufra.user.id, Naufra.user.lid]) {
    if (j) numerodono.push(String(j).replace(/:\d+@/, '@'))
  }
}


const verificarN = async(sla) => {
const [result] = await Naufra.onWhatsApp(sla)
if(result == undefined) {
enviar("Este usuário no existe en WhatsApp")
} else {
enviar(`${sla} Número existente en WhatsApp con  id: ${result.jid}`)
}
}
    
// Constantes is
 const isGroup = info.key.remoteJid.endsWith('@g.us')
// ✅ V6: en los mensajes que manda el propio bot, Baileys 7 a veces deja el
// participante vacío (null) y eso daba "Cannot read properties of null (reading 'split')".
const sender = (isGroup
  ? (info.key.participantPn || info.key.participant || info.participant)
  : (info.key.senderPn || from))
  || (info.key.fromMe ? (Naufra.user.id.split(':')[0] + '@s.whatsapp.net') : from)
let groupMetadata = null;

if (isGroup) {
    groupMetadata = cacheGet(from);

    if (!groupMetadata) {
        groupMetadata = await Naufra.groupMetadata(from).catch(() => null);
        if (groupMetadata) cacheSet(from, groupMetadata);
    }
}

const groupName = groupMetadata?.subject || '';
const groupDesc = groupMetadata?.desc || '';
const groupMembers = groupMetadata?.participants || [];
const nome = info.pushName ? info.pushName : ''
const groupAdmins = groupMembers.filter(p => p.admin);
const Sadm = isGroup ? getGroupAdmins(groupAdmins) :''
const isCmd = body.startsWith(prefixo)
const messagesC = pes.slice(0).trim().split(/ +/).shift().toLowerCase()
const args = isCmd
  ? body.slice(prefixo.length).trim().split(/ +/).slice(1)
  : [];
const q = args.join(' ')
const text = args.join(' ')

  // MULTIPREFIJO 
const removeAccents = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const comando = isCmd
  ? removeAccents(
      body.slice(prefixo.length).trim().split(/ +/)[0].toLowerCase()
    )
  : "";
const mentions = (teks, memberr, id) => {
(id == null || id == undefined || id == false) ? Naufra.sendMessage(from, {text: teks.trim(), mentions: memberr}) : Naufra.sendMessage(from, {text: teks.trim(), mentions: memberr})}
const quoted = info.quoted ? info.quoted : info
const mime = (quoted.info || quoted).Mimetype || ""
const sleep = async (ms) => {return new Promise(resolve => setTimeout(resolve, ms))}
const pushname = info.pushName ? info.pushName : ''
const isBot = info.key.fromMe ? true : false
const senderNumber = sender.split("@")[0]
const BotNumber = Naufra.user.id.split(':')[0]+'@s.whatsapp.net'
const senderAlt = isGroup ? info.key.participant : from
const isOwner = numerodono.includes(sender) || numerodono.includes(senderAlt)


// 🛡️ En Baileys 7 los admins pueden venir con LID (@lid) o con número (@s.whatsapp.net).
// Comparamos todas las formas para que los admins sí sean reconocidos.
const _idsDelQueEscribe = [sender, info.key.participant, info.key.participantPn, info.key.participantLid, info.key.participantAlt]
  .filter(Boolean).map(j => String(j).split(':')[0].split('@')[0])
const isGroupAdmins = groupAdmins.some(admin =>
  [admin.id, admin.phoneNumber, admin.lid].filter(Boolean)
    .some(j => _idsDelQueEscribe.includes(String(j).split(':')[0].split('@')[0])));
const isBotGroupAdmins = esAdminFlexible(Naufra, groupAdmins.flatMap(p => [p.id, p.phoneNumber, p.lid].filter(Boolean)));

function esAdminFlexible(Naufra, listaDeAdmins = []) {
  if (!Naufra?.authState?.creds?.me) return false;
  // Número y LID del bot, sin ":xx" ni "@..."
  const base = (jid) => String(jid || '').split(':')[0].split('@')[0];
  const botIds = [Naufra.authState.creds.me.id, Naufra.authState.creds.me.lid, Naufra.user?.id, Naufra.user?.lid]
    .filter(Boolean).map(base);
  return listaDeAdmins.some(adminJid => adminJid && botIds.includes(base(adminJid)));
}

const isUrl = (url) => { return url.match(new RegExp(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)/, 'gi')) }
const deviceType = info.key.id.length > 21 ? 'Android' : info.key.id.substring(0, 2) == '3A' ? 'IPhone' : 'WhatsApp web'
const options = { timeZone: 'America/Lima', hour12: false }
const data = new Date().toLocaleDateString('PE', { ...options, day: '2-digit', month: '2-digit', year: '2-digit' })
const hora = new Date().toLocaleTimeString('PE', options) 

           // Constantes if nuevas
const isBanGp = isGroup ? bngp.includes(from) : false
const isAntipv = Antipv.includes('activo')
const isReg = checkOfReg(sender)
 const isAntiLink = isGroup ? antilink.includes(from) : false 
const coins = MoneyOfSender(sender)
 
 // 🟢 Sistema de encendido/apagado global del bot

const estadoPath = './settings/estadoBot.json'


if (!fs.existsSync(estadoPath)) {
  fs.writeFileSync(estadoPath, JSON.stringify({ activo: true }, null, 2))
}
let botActivo = JSON.parse(fs.readFileSync(estadoPath)).activo
function guardarEstadoBot(estado) {
  fs.writeFileSync(estadoPath, JSON.stringify({ activo: estado }, null, 2))
  botActivo = estado
}

//

//MODO ADMIN 

const modoAdminPath = './settings/Grupo/Json/modo_admin.json';
const modoAdminList = fs.existsSync(modoAdminPath) ? JSON.parse(fs.readFileSync(modoAdminPath)) : [];
const isModoAdmin = isGroup ? modoAdminList.includes(from) : false;



 //Funciones nuevas
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
} 
function DLT_FL(file) {
        try {
            fs.unlinkSync(file);
        } catch (error) {
            return;
        }
    }
    

 const enviar = (texto, extra = {}) => {
 Naufra.sendMessage(from,{ text : texto, ...extra }, {quoted : info})
 }
 
 //rangos
const rangos = JSON.parse(fs.readFileSync('./settings/rangos.json'))
const YouN = levelOfsender(sender)
const Mlevel = rangos[YouN] || '🎖️𝐒𝐢𝐧 𝐑𝐚𝐧𝐠𝐨🎖️'

 
 

 
 const Rrxp = Rxp(sender)
 const Crxp = xpOfsender(sender)
 var Mrxp ;
 if(Crxp <= Rrxp + 50){
 var Mrxp = '*▒▒▒▒▒▒▒▒▒▒ 0%*'
 }else if(Crxp <= Rrxp + 100){
 var Mrxp = '*█▒▒▒▒▒▒▒▒▒ 10%*'
 }else if(Crxp <= Rrxp + 200){
 var Mrxp = '*██▒▒▒▒▒▒▒▒ 20%*'
 }else if(Crxp <= Rrxp + 300){
 var Mrxp = '*███▒▒▒▒▒▒▒ 30%*'
 } else if(Crxp <= Rrxp + 400){
 var Mrxp = '*████▒▒▒▒▒▒ 40%*'
 }else if(Crxp <= Rrxp + 500){
 var Mrxp = '*█████▒▒▒▒▒ 50%*'
 }else if(Crxp <= Rrxp + 600){
 var Mrxp = '*██████▒▒▒▒ 60%*'
 }else if(Crxp <= Rrxp + 700){
 var Mrxp = '*███████▒▒▒ 70%*'
 }else if(Crxp <= Rrxp + 800){
 var Mrxp = '*████████▒▒ 80%*'
 }else if(Crxp <= Rrxp + 999){
 var Mrxp = '*█████████▒ 90%*'
 } else if(Crxp >= Rrxp + 1000){
 var Mrxp = '*██████████ 100%*'
 }
 
             // 𝙽iveles
 // Constantes if
 const isImage = type == "imageMessage"
const isVideo = type == "videoMessage"
const isAudio = type == "audioMessage"
const isSticker = type == "stickerMessage"
const isContact = type == "contactMessage"
const isLocation = type == "locationMessage"
const isProduct = type == "productMessage"
const isMedia = (type === "imageMessage" || type === "videoMessage" || type === "audioMessage") 
typeMessage = body.substr(0, 50).replace(/\n/g, "")
if (isImage) typeMessage = "Image"
else if (isVideo) typeMessage = "Video"
else if (isAudio) typeMessage = "Audio"
else if (isSticker) typeMessage = "Sticker"
else if (isContact) typeMessage = "Contact"
else if (isLocation) typeMessage = "Location"
else if (isProduct) typeMessage = "Product"
const isQuotedMsg = type === "extendedTextMessage" && content.includes("textMessage")
const isQuotedImage = type === "extendedTextMessage" && content.includes("imageMessage")
const isQuotedVideo = type === "extendedTextMessage" && content.includes("videoMessage")
const isQuotedDocument = type === "extendedTextMessage" && content.includes("documentMessage")
const isQuotedAudio = type === "extendedTextMessage" && content.includes("audioMessage")
const isQuotedSticker = type === "extendedTextMessage" && content.includes("stickerMessage")
const isQuotedContact = type === "extendedTextMessage" && content.includes("contactMessage")
const isQuotedLocation = type === "extendedTextMessage" && content.includes("locationMessage")
const isQuotedProduct = type === "extendedTextMessage" && content.includes("productMessage")


// ¿El mensaje citado trae una foto o video "normal" (que el /s de siempre ya sabe leer)?
const RSMtieneMediaNormal = (q) => !!(q?.imageMessage || q?.videoMessage || q?.viewOnceMessageV2?.message?.imageMessage || q?.viewOnceMessageV2?.message?.videoMessage || q?.viewOnceMessage?.message?.imageMessage || q?.viewOnceMessage?.message?.videoMessage)

const getFileBuffer = async (mediakey, MediaType) => {
const stream = await downloadContentFromMessage(mediakey, MediaType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]) }
return buffer}



// 🖼️ Devuelve la imagen que mandaron con el comando o la imagen respondida (o null)
const obtenerImagenDelMensaje = async () => {
  try {
    const citado = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
    const img = info.message?.imageMessage
      || citado?.imageMessage
      || citado?.viewOnceMessageV2?.message?.imageMessage
      || citado?.viewOnceMessage?.message?.imageMessage
      || info.message?.viewOnceMessageV2?.message?.imageMessage
    if (!img) return null
    return await getFileBuffer(img, 'image')
  } catch (e) {
    console.log('Error leyendo imagen:', e.message)
    return null
  }
}

//funcion para mencionar 

const obtenerMencionado = (info) => {
    const context = info.message?.extendedTextMessage?.contextInfo
        || info.message?.contextInfo
        || null;

    if (context?.mentionedJid && context.mentionedJid.length > 0) {
        return context.mentionedJid[0];
    }

    if (context?.participant) {
        return context.participant;
    }

    return null;
};

     //  Time
const runtime = function(seconds) {
    seconds = Number(seconds);
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60); // Utilizando Math.floor() para asegurar que los segundos sean enteros
    const parts = [];    
    if (days > 0) {
        parts.push(days + (days === 1 ? " 𝙳𝙸𝙰" : " 𝙳𝙸𝙰𝚂"));
    }
    if (hours > 0) {
        parts.push(hours + (hours === 1 ? " 𝙷𝙾𝚁𝙰" : " 𝙷𝙾𝚁𝙰𝚂"));
    }
    if (minutes > 0) {
        parts.push(minutes + (minutes === 1 ? "  𝙼𝙸𝙽𝚄𝚃𝙾" : " 𝙼𝙸𝙽𝚄𝚃𝙾𝚂"));
    }
   if (remainingSeconds > 0) {
    parts.push(remainingSeconds + (remainingSeconds === 1 ? " 𝚂𝙴𝙶𝚄𝙽𝙳𝙾" : " 𝚂𝙴𝙶𝚄𝙽𝙳𝙾𝚂"));
    }    
    return parts.join(', ');
}

  // Respuesta
     const respuesta = {
  admin: "『 🚫 𝒏𝒐 𝒆𝒓𝒆𝒔 𝒖𝒏 𝒂𝒅𝒎𝒊𝒏 』",
  botadmin: "『 ⚠️ 𝒆𝒍 𝒃𝒐𝒕 𝒅𝒆𝒃𝒆 𝒕𝒆𝒏𝒆𝒓 𝒑𝒆𝒓𝒎𝒊𝒔𝒐 𝒅𝒆 𝒂𝒅𝒎𝒊𝒏 』",
  grupos: "『 💬 𝒄𝒐𝒎𝒂𝒏𝒅𝒐 𝒅𝒊𝒔𝒑𝒐𝒏𝒊𝒃𝒍𝒆 𝒔𝒐𝒍𝒐 𝒆𝒏 𝒈𝒓𝒖𝒑𝒐𝒔 』",
  vacio: "『 ❓ 𝒆𝒔𝒄𝒓𝒊𝒃𝒆 𝒂𝒍𝒈𝒐, 𝒏𝒐 𝒑𝒖𝒆𝒅𝒐 𝒂𝒅𝒊𝒗𝒊𝒏𝒂𝒓 』",
  miowner: "『 ⛔ 𝒏𝒐 𝒆𝒓𝒆𝒔 𝒎𝒊 𝒄𝒓𝒆𝒂𝒅𝒐𝒓 』",

  registro: `
╔════◇◆◇════╗
💬 ❝ 𝑷𝒓𝒊𝒎𝒆𝒓𝒐 𝒅𝒆𝒃𝒆𝒔 𝒓𝒆𝒈𝒊𝒔𝒕𝒓𝒂𝒓𝒕𝒆 🤔 ¡𝑬𝒔 𝒇𝒂𝒄𝒊𝒍! 😄 ❞
💬 ❝ 𝑬𝒔𝒄𝒓𝒊𝒃𝒆:  .𝒓𝒆𝒈 ❞
╚════◇◆◇════╝
`,

  yaregistro: `
╔══════◇◆◇══════╗
💬 ❝ 𝑳𝒐 𝒍𝒂𝒎𝒆𝒏𝒕𝒐, 𝒚𝒂 𝒆𝒔𝒕𝒂́𝒔 𝒓𝒆𝒈𝒊𝒔𝒕𝒓𝒂𝒅𝒐 🗒 ❞
╚══════◇◆◇══════╝
`,

  coins: `『 💰 ᴄᴏɪɴs ɪɴsᴜғɪᴄɪᴇɴᴛᴇs @${sender.split('@')[0]} 』`
}

 
   // Verificados
 const SvnC = {key : {participant : '0@s.whatsapp.net'},message : {contactMessage : {displayName : `${pushname}`}}};
 
  // Funciones para crear códigos de 6 Digitos
  
  function generarCodigo() {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = '';
    for (let i = 0; i < 6; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        codigo += caracteres.charAt(indice);
    }
    return codigo;
}


 // MENSAJES EN CONSOLA
 
// comando pv
if (!isGroup && isCmd) console.log( '\n  ╔─━━━━ ', color(' 𝗖𝗠𝗗 「 𝗨𝗦𝗨𝗔𝗥𝗜𝗢 」','blue'), '━━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOMBRE :','lime'),color(pushname,'cyan'),'\n',
color(' COMANDO :','lime'),color(comando,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DATOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━ '),color ('𝗘𝗹𝗶𝘀𝘃𝗮𝗻 | 𝗥𝘆𝘂𝗸','red'), '━━━━━─╝')

//pv
if (!isCmd && !isGroup) console.log( '\n  ╔─━━━━━', color(' 𝗖𝗛𝗔𝗧 「 𝗕𝗢𝗧 」','blue'), '━━━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOMBRE :','lime'),color(pushname,'cyan'),'\n',
color(' MENSAJE :','lime'),color(budy,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DATOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━━━ '),color ('【✔】 ','red'), '━━━━━━━━━─╝')

//comando grupo
if (isCmd && isGroup) console.log( '\n  ╔─━━━ ', color('  𝗖𝗠𝗗「 𝗨𝗦𝗨𝗔𝗥𝗜𝗢 」','blue'), '━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOMBRE :','lime'),color(pushname,'cyan'),'\n',
color(' COMANDO :','lime'),color(comando,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DATOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━ '),color ('𝗘𝗹𝗶𝘀𝘃𝗮𝗻 | 𝗥𝘆𝘂𝗸','red'), '━━━━━─╝')

//mensaje grupo
if (!isCmd && isGroup) console.log( '\n  ╔─━━━━━', color(' 𝗖𝗛𝗔𝗧「 𝗕𝗢𝗧 」','blue'), '━━━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOMBRE :','lime'),color(pushname,'cyan'),'\n',
color(' MENSAJE :','lime'),color(budy,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DATOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━━━━ '),color ('【✔】 ','red'), '━━━━━━━━━─╝')
   
  
   expiredClaim();
 expiredMinar()
expiredAttp()
expiredEmoji()
expiredEve()
expiredDayli()
expiredPescar()
expiredRuleta()
//ban grupo
// En un grupo baneado el bot no responde... salvo al dueño para que pueda usar /unbangp
if(isBanGp && !(isOwner && comando === 'unbangp')) {
return
}
      // antiprivado
if(isAntipv && !isGroup && !isOwner){
Naufra.updateBlockStatus(sender, 'block')
}

// 🔇 Aplica el silencio del comando .mute: si el que escribe está silenciado en
// este grupo, se le borra el mensaje (menos si ya venció el tiempo, ahí se le
// levanta el silencio automáticamente).
if (isGroup) {
  const grupoSilenciado = muted.find(g => g.jid === from)
  if (grupoSilenciado && grupoSilenciado.numbers.includes(sender)) {
    const limiteMute = (grupoSilenciado.untils && grupoSilenciado.untils[sender]) || 0
    if (Date.now() < limiteMute) {
      try {
        await Naufra.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender } })
      } catch (e) {}
      return
    } else {
      grupoSilenciado.numbers = grupoSilenciado.numbers.filter(u => u !== sender)
      if (grupoSilenciado.untils) delete grupoSilenciado.untils[sender]
      fs.writeFileSync('./settings/Grupo/Json/muted.json', JSON.stringify(muted, null, 2))
    }
  }
}

// 🚫 ANTILINK — en la V5 estaba dentro de los comandos y solo revisaba mensajes
// que empezaban con el prefijo, por eso casi nunca funcionaba.
{
/// 🚫 ANTILINK MEJORADO CON DEPURACIÓN Y COMPATIBILIDAD LID/JID

const texto = (budy || "").toLowerCase()

if (isGroup && isAntiLink && !isBot && !isGroupAdmins && !isOwner) { // !isBot: que no se expulse a sí mismo por sus propios links
  if (texto.includes(".com") || texto.includes("http://") || texto.includes("https://")) {
    console.log("⚠️ Enlace detectado:", texto)

    const groupMetadata = await Naufra.groupMetadata(from)
    const botIsAdmin = groupMetadata.participants.find(p => p.id === owner && p.admin)
    if (!isBotGroupAdmins) return enviar("⚠️ No soy administrador, no puedo expulsar.")

    const member = groupMetadata.participants.find(p => p.id === sender)
    if (!member) return console.log("⚠️ El usuario ya no está en el grupo.")

    const Kick = jidNormalizedUser(sender)
    console.log("👞 Intentando expulsar a:", Kick)

    try {
      console.log("🗑️ Eliminando mensaje...")
      await Naufra.sendMessage(from, { 
        delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender } 
      })

      console.log("🚷 Expulsando usuario...")
      const result = await Naufra.groupParticipantsUpdate(from, [Kick], "remove")
      console.log("✅ Resultado expulsión:", result)

      await enviar(`🚫 Se detectó un link prohibido, el usuario @${sender.split("@")[0]} fue eliminado`, { mentions: [sender] })

    } catch (err) {
      console.log("❌ Error al ejecutar antilink:")
      console.log("Mensaje:", err.message)
      console.log("Stack completo:", err)
      await enviar(`⚠️ No se pudo expulsar a @${sender.split("@")[0]}.\nMotivo: ${err.message}`, { mentions: [sender] })
    }
  }
}
}

// 🎮 ZONA DE JUEGOS: jugadas escritas sin prefijo ("acepto", "BANG", "yo", "pasar", números del tablero…)
if (!isCmd && botActivo && !(isModoAdmin && !isGroupAdmins && !isOwner)) {
  if (await Temas.escuchar({
    Naufra, info, from, sender, pushname, prefixo,
    // Texto del mensaje aunque venga en otro formato (mensajes temporales, etc.)
    budy: budy || body || info.message?.conversation || info.message?.extendedTextMessage?.text ||
      info.message?.ephemeralMessage?.message?.conversation || info.message?.ephemeralMessage?.message?.extendedTextMessage?.text || '',
    isGroup, isGroupAdmins, isOwner, groupMembers, misIds: _idsDelQueEscribe,
    addXp, addkoin, delkoin, MoneyOfSender, respuesta
  })) return
}

// ✨ V8: guarda nombres (para /qc) y fotos recientes (para /stpack)
try {
  require('./fuction/api/apiextra.js').recordarNombre(sender, pushname)
  if (!info.key.fromMe || !String(info.key.id || '').startsWith('3EB0')) require('./fuction/api/stickerpack.js').guardarReciente(info, from, sender)
} catch (e) {}

if (!isCmd) return;

// INICIO DE COMANDOS
//solo funciona si está activado el bot
// Si el grupo está en modo admin y el usuario no es admin ni owner, se bloquea su acceso
if (isModoAdmin && !isGroupAdmins && !isOwner) return;
if (!botActivo && !isOwner) return

// 🔑 COMANDOS QUE USAN LA API OFICIAL (api.naufrabot.com)
// Si el dueño todavía no puso su NAUFRA_KEY en settings.json, en vez de dar
// un error raro, el bot explica cómo conseguir la clave.
const comandosConApi = [
  'miapi', 'apikey', 'attp', 'attp2', 'attp3', 'attp4', 'attp5', 'attp6', 'ship',
  'gpt', 'gpt4', 'openai', 'chatgpt', 'ia', 'llama', 'meta', 'simi', 'infocomando', 'infocmd',
  'ytsearch', 'play', 'play2', 'playvideo', 'ytmp4', 'playdoc', 'fb', 'facebook', 'tiktok', 'x', 'twitter',
  'mediafire', 'instagram', 'pinterest', 'pin', 'descargarapk', 'apk',
  'horoscopo', 'wikipedia', 'wiki', 'google', 'g', 'clima', 'tiempo', 'mareas', 'marea',
  'hd', 'fullhd', 'remini', 'mejorar', 'removebg', 'quitarfondo', 'sinfondo',
  'imagine', 'imaginar', 'dalle', 'crearimagen', 'buscarsticker', 'stickersearch', 'ssearch',
  'perfilff', 'ffinfo', 'ff', 'clanff', 'infoclan',
  // V8
  'navidad', 'snavidad', 'qc', 'brat', 'bratvid', 'stickertexto', 'stxt', 'ruletasorteo', 'compatibilidad', 'compat',
  'revisar', 'revisarlink', 'ruc', 'rastreo', 'rastrear', 'buscarpack', 'descargarpack', 'bajarpack'
]
if (comandosConApi.includes(comando) && !tieneApiKey()) {
  return enviar(`🔑 *Este comando necesita la API oficial de NaufraBot*

El dueño del bot todavía no colocó su *API Key*.
👑 Dueño: escribe *${prefixo}setclave TU_CLAVE* (o ponla en settings/settings.json, campo NAUFRA_KEY).

🌐 Consigue tu clave aquí: https://api.naufrabot.com
📚 Escribe *${prefixo}comprarapi* para ver los pasos.`)
}

// 🎮 JUEGOS TEMÁTICOS (Remielle / ZZZ y Dandy's World)
// Si el comando es de estos juegos, se atiende en Games/Js/temas.js y aquí termina.
if (await Temas.manejar({
  Naufra, info, from, sender, pushname, comando, args, q, prefixo,
  isGroup, isReg, isGroupAdmins, isOwner, enviar, respuesta,
  addXp, addkoin, delkoin, MoneyOfSender, groupMembers, misIds: _idsDelQueEscribe, budy
})) return

// 💎 Comandos que son del NaufraBot VIP
if (require('./fuction/api/vip.js').COMANDOS.includes(comando)) return enviar(require('./fuction/api/vip.js').aviso(comando, prefixo))

// ✨ V8: datos que usan los comandos nuevos de la API (fuction/api/)
const ctxApi = () => ({
  naufra: Naufra, from, info, args, q, prefix: prefixo, sender, pushname, isGroup, isGroupAdmins, isOwner,
  isBotGroupAdmins, NAUFRA_KEY, getFileBuffer, reply: (t) => enviar(t), NomeDoBot: Bot,
  settingis: { NomeDoBot: Bot }, NickDono: creador, SoDono: isOwner,
  reagir: (jid, emoji) => Naufra.sendMessage(jid, { react: { text: emoji, key: info.key } }).catch(() => {})
})

switch(comando) {

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS NUEVOS V8 (usan la API: api.naufrabot.com)
// ══════════════════════════════════════════════════════════
case 'qc': case 'brat': case 'bratvid': case 'stickertexto': case 'stxt':
case 'ruletasorteo': case 'compatibilidad': case 'compat': case 'revisar': case 'revisarlink':
case 'ruc': case 'rastreo': case 'rastrear':
  if (!isReg) return enviar(respuesta.registro)
  await require('./fuction/api/apiextra.js').ejecutar(comando, ctxApi())
break

// 🎨 Lista de formas para stickers (/s -c, /s -v…)
case 'formas':
  enviar(require('./fuction/api/stickerapi.js').ayudaFormas(prefixo))
break

// 🎄 Sticker animado con cosas cayendo (responde a una foto)
case 'navidad': case 'snavidad': {
  if (!isReg) return enviar(respuesta.registro)
  const foto = await obtenerImagenDelMensaje()
  if (!foto) return enviar(`🎄 Responde a una *foto* con *${prefixo}navidad Feliz Navidad*
Estilos: nieve · arboles · munecos · regalos · corazones · estrellas
Ej: *${prefixo}navidad munecos -c Te quiero*`)
  ctxApi().reagir(from, '🎄')
  try {
    await require('./fuction/api/stickerapi.js').animado({ naufra: Naufra, from, info, imagen: foto, args, apikey: NAUFRA_KEY, pack: Bot, autor: pushname })
    await addXp(sender, 1)
  } catch (e) { enviar('❌ No pude hacer el sticker: ' + e.message) }
}
break

// 📦 Paquetes de stickers
case 'stpack': case 'stickerpack': case 'crearpack':
case 'buscarpack': case 'descargarpack': case 'bajarpack':
case 'modopack':
  if (!isReg) return enviar(respuesta.registro)
  await require('./fuction/api/stickerpack.js').comando(comando, ctxApi())
break

// 💎 Funciones del VIP: cuentan qué hacen y dónde conseguirlo
case 'vip': case 'botvip':
  enviar(require('./fuction/api/vip.js').resumen(prefixo))
break

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: COMANDOS DE PRUEBA (bien para copiar y pegar cuando quieras crear uno nuevo)
// ══════════════════════════════════════════════════════════
case 'prueba':
enviar(`Este es un comando de prueba 🌟🌟

......`);
break

case 'comando2':
enviar(`🧩Este es un comando nuevo`);
break
//Comandos owner


  

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: SOLO DUENO / API Y CONTROL DEL BOT (encender, apagar, prefijo, reiniciar)
// ══════════════════════════════════════════════════════════
// 🔑 Guardar la API key desde WhatsApp (útil en los bots conectados por la página)
case 'setclave': case 'setkey': case 'setapikey': {
  if (!isOwner) return enviar(respuesta.miowner)
  const nueva = String(args[0] || '').trim()
  if (nueva.length < 4) return enviar(`🔑 Uso: *${prefixo}setclave TU_CLAVE*\nConsíguela en https://api.naufrabot.com`)
  try {
    const cfg = JSON.parse(fs.readFileSync('./settings/settings.json', 'utf8'))
    cfg.NAUFRA_KEY = nueva
    fs.writeFileSync('./settings/settings.json', JSON.stringify(cfg, null, 2))
    NAUFRA_KEY = nueva
  } catch (e) { return enviar('❌ No pude guardar la clave: ' + e.message) }
  // Borramos el mensaje con la clave para que no quede a la vista en el grupo
  try { await Naufra.sendMessage(from, { delete: info.key }) } catch (e) {}
  enviar('✅ *API key guardada.* Ya funcionan las descargas y comandos con 🔑.\nRevisa tu saldo con *' + prefixo + 'miapi*')
}
break

case 'miapi':
case 'apikey': {

try{

const apiURL = `${APINAUFRA}/api/keyinfo?apikey=${NAUFRA_KEY}`;

const data = await fetchJson(apiURL);

if(!data.status){
return enviar("❌ Error consultando API");
}

enviar(`🔑 *INFORMACIÓN DE API*

👤 Usuario: ${data.usuario}

📊 Requests usadas: ${data.usadas}
📦 Límite total: ${data.limite}

⚡ Restantes: ${data.restantes}

🌐 API: api.naufrabot.com`);

}catch(e){

console.log(e)

enviar("❌ Error consultando API")

}

}
break;
  
  
  case 'menu':

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: MENU PRINCIPAL
// ══════════════════════════════════════════════════════════
case 'help': {
    if (!isGroup) return;
    if (!isReg) return enviar(respuesta.registro);

    const Mnu = Menu(timeFt, Bot, prefixo, sender, groupName, groupMembers);

    // Enviar imagen del menú completa
    await Naufra.sendMessage(from, {
        image: { url: JpgBot },
        caption: Mnu,
        mentions: [sender]
    }, { quoted: info });
}
break;

case 'boton': 
case 'botonon':
case 'encenderbot':
  if (!isOwner) return enviar(respuesta.miowner)
  if (botActivo) return enviar('✅ El bot ya está encendido.')
  guardarEstadoBot(true)
  enviar('🤖 El bot ha sido *ACTIVADO* y volverá a responder a los comandos.')
break

case 'botoff':
case 'apagabot':
case 'offbot':
  if (!isOwner) return enviar(respuesta.miowner)
  if (!botActivo) return enviar('⚠️ El bot ya estaba apagado.')
  guardarEstadoBot(false)
  enviar('😴 El bot ha sido *DESACTIVADO* y dejará de responder a los comandos.')
break

case 'setprefix':
case 'setprefijo': {
if (!isOwner) return enviar(respuesta.miowner)

if (!q) {
return enviar(`✏️ Escribe un nuevo prefijo.

Ejemplo:
${prefixo}setprefix !

📌 Prefijo actual: ${prefixo}`)
}

try {
const nuevoPrefijo = q.trim()

if (nuevoPrefijo.length > 3) {
return enviar("❌ El prefijo no puede tener más de 3 caracteres.")
}

const settingsPath = "./settings/settings.json"
const settings = JSON.parse(fs.readFileSync(settingsPath))

settings.prefijo = nuevoPrefijo

fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2))

// Cambiar el prefijo en memoria (sin reiniciar)
prefixo = nuevoPrefijo

enviar(`✅ Prefijo cambiado correctamente.

🔹 Nuevo prefijo: *${prefixo}*

🚀 Ya puedes usar el nuevo prefijo.`)

} catch (e) {
console.log(e)
enviar("❌ Error al cambiar el prefijo.")
}
}
break


case 'antiprivado':
case 'antipv':{
if(!isOwner) return enviar(respuesta.miowner)
if(args[0]=== 'on' ){
if(isAntipv) return enviar('El anti-privado ya esta activo')
Antipv.push('activo')
fs.writeFileSync('./settings/Grupo/Json/chat.json' , JSON.stringify(Antipv))
enviar('Anti-privado activado exitosamente')
} else if(args[0] === 'off'){
if(!isAntipv) return enviar('El anti-privado ya estaba desactivado')
Antipv.splice(Antipv.indexOf('activo'), 1)
fs.writeFileSync('./settings/Grupo/Json/chat.json' , JSON.stringify(Antipv))
enviar('Anti-privado desactivado exitosamente')
} else {
enviar('on para activar y off para desactivar')
}
}
break 



// 👁️ VISTA ÚNICA (nueva versión, traída del bot VIP)
// Antes se reenviaba el enlace cifrado y fallaba. Ahora se descarga y descifra el archivo.
case 'revelar': case 'rvo': case 'rvisu': case 'revelarvisu': case 'open': {
  if (isGroup) {
    if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin || '⛔ Solo los admins pueden usar este comando.')
    if (!gruposVistaUnica().includes(from) && !isOwner) return enviar(`❌ Revelar vista única está desactivado en este grupo.\nUn admin lo activa con *${prefixo}x9visuunica 1*`)
  } else if (!isOwner) return enviar(respuesta.miowner)

  const ctxVU = info.message?.extendedTextMessage?.contextInfo
  if (!ctxVU?.stanzaId) return enviar('⚠️ *Responde* a la foto, video o audio de *vista única* con este comando.')
  try {
    const r = await VU.obtener(Naufra, ctxVU.stanzaId, ctxVU.quotedMessage, from, ctxVU.participant)
    if (!r || r.sinMedia) return enviar('❌ Responde a una *foto, video o audio* de vista única.')
    if (r.noEntregada) return enviar(VU.explicarFallo(r, prefixo, isOwner))
    if (r.caducada || !r.buffer) return enviar('⌛ Esa vista única ya no se puede recuperar (ya la abrieron o pasó mucho tiempo).\n💡 Con *' + prefixo + 'x9visuunica 1* el bot guarda las nuevas apenas llegan.')
    const etiqueta = '👁️ *VISTA ÚNICA REVELADA*'
    if (r.tipo === 'image') await Naufra.sendMessage(from, { image: r.buffer, caption: (r.caption ? r.caption + '\n\n' : '') + etiqueta }, { quoted: info })
    else if (r.tipo === 'video') await Naufra.sendMessage(from, { video: r.buffer, mimetype: r.mimetype || 'video/mp4', caption: (r.caption ? r.caption + '\n\n' : '') + etiqueta }, { quoted: info })
    else await Naufra.sendMessage(from, { audio: r.buffer, mimetype: r.mimetype || 'audio/ogg; codecs=opus', ptt: true }, { quoted: info })
  } catch (e) {
    console.log('❌ Error al revelar vista única:', e)
    enviar('❌ Ocurrió un error al revelar el contenido.')
  }
}
break

// 👁️ Activar / desactivar el guardado de vistas únicas en el grupo
case 'x9visuunica': case 'x9vistaunica': case 'vistaunica': {
  if (!isGroup) return enviar('👥 Este comando es para grupos.')
  if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin || '⛔ Solo los admins pueden usar este comando.')
  const lista = gruposVistaUnica()
  if (args[0] === '1') {
    if (lista.includes(from)) return enviar('✅ Ya estaba activado.')
    lista.push(from); fs.writeFileSync(vistaUnicaPath, JSON.stringify(lista, null, 2))
    enviar(`👁️ *Vista única activada.*\nDesde ahora el bot guarda cada vista única al llegar (24 h), y los admins la pueden ver con *${prefixo}revelar* respondiéndola. También sirve para hacer sticker con *${prefixo}s*.\n\n${_conexion.info.efectivo === 'web' ? `⚠️ El bot está en modo *WhatsApp Web* y así WhatsApp no le manda las vistas únicas. El dueño debe usar *${prefixo}modoconexion android*.` : '✅ Modo de conexión: ' + _conexion.texto()}`)
  } else if (args[0] === '0') {
    if (!lista.includes(from)) return enviar('❌ Ya estaba desactivado.')
    fs.writeFileSync(vistaUnicaPath, JSON.stringify(lista.filter(x => x !== from), null, 2))
    enviar('🙈 Vista única desactivada en este grupo.')
  } else enviar(`*${prefixo}x9visuunica 1* para activar · *${prefixo}x9visuunica 0* para desactivar\nAhora: ${lista.includes(from) ? '✅ activado' : '❌ desactivado'}`)
}
break

// 📡 Cambiar cómo se conecta el bot (web / android / business)
case 'modoconexion': case 'modoconexión': {
  if (!isOwner) return enviar(respuesta.miowner)
  const _modo = String(args[0] || '').toLowerCase()
  const rec = VU.recepcion
  const diagnostico = `📊 *Diagnóstico de vistas únicas* (desde que el bot inició):
• Con contenido: *${rec.conContenido}*
• Vacías: *${rec.vacias}*
${rec.vacias && !rec.conContenido ? '→ WhatsApp *no* le está entregando las vistas únicas al bot.' : rec.conContenido ? '→ ✅ Las vistas únicas llegan bien.' : '→ Todavía no llegó ninguna. Pide que te manden una para probar.'}`
  if (!['android', 'web', 'business'].includes(_modo)) return enviar(`📡 *MODO DE CONEXIÓN*
Ahora: *${_conexion.texto()}*
Baileys: *${_conexion.info.version || '?'}* ${_conexion.info.soportaAndroid ? '✅ soporta Android' : '❌ no soporta Android (ejecuta *npm install*)'}
Teléfono principal: *${_conexion.esBusiness() ? 'WhatsApp Business' : (_conexion.info.telefono || 'desconocido')}*

${diagnostico}

*${prefixo}modoconexion android* → para que lleguen las vistas únicas (si tu número es Business se ajusta solo)
*${prefixo}modoconexion web* → volver a como estaba`)
  if (_modo !== 'web' && !_conexion.info.soportaAndroid) return enviar(`❌ Tu Baileys (*${_conexion.info.version || '?'}*) no soporta el modo Android. Ejecuta *npm install* y reinicia.`)
  if (_modo === _conexion.info.modo) return enviar(`Ya está en modo *${_conexion.texto()}*.\n\n${diagnostico}`)
  try {
    const cfg = JSON.parse(fs.readFileSync('./settings/settings.json', 'utf8'))
    cfg.modo_conexion = _modo
    fs.writeFileSync('./settings/settings.json', JSON.stringify(cfg, null, 2))
  } catch (e) { return enviar('❌ No pude guardar el ajuste: ' + e.message) }
  await enviar(`✅ Modo *${_modo}* guardado. *Me reinicio en 5 segundos.*

Después:
1️⃣ Pide que te manden una vista única y prueba *${prefixo}revelar*.
2️⃣ Si sigue sin llegar, mira *${prefixo}modoconexion*. Si dice que llegan *vacías*, hay que vincular otra vez una sola vez: apaga el bot, borra la carpeta *session* y vincúlalo de nuevo.

Si algo falla al conectar: *${prefixo}modoconexion web* (o pon "modo_conexion": "web" en settings/settings.json).`)
  setTimeout(() => process.exit(0), 5000)
}
break

case 'reiniciar': {
    console.log("=== DEBUG REINICIAR ===");
    console.log("Número que ejecuta el comando:", sender);
    console.log("Número(s) configurados como owner:", global.owner || owner || "No definido");
    console.log("¿Es owner?:", isOwner);

    if (!isOwner) return enviar(respuesta.miowner);

    enviar('𝚁𝙴𝙸𝙽𝙸𝙲𝙸𝙰𝙽𝙳𝙾, 𝙰𝙶𝚄𝙰𝚁𝙳𝙴 𝚄𝙽 𝙼𝙾𝙼𝙴𝙽𝚃𝙾 ');
    setTimeout(async () => {
        console.log("Reiniciando el bot...");
        process.exit(0);
    }, 1000);
}
break;


//información 

case 'infobot': case 'ping': {
if (!isGroup) return
let timestamp = speed()
let latensi = speed() - timestamp
uptime = process.uptime()
botinfo = `
╔═【 𝑰𝒏𝒇𝒐 𝒅𝒆𝒍 𝑩𝒐𝒕 】═╗
⏰  𝐇𝐎𝐑𝐀  »  ${time}
📅  𝐅𝐄𝐂𝐇𝐀 »  ${data}
🤖  𝐍𝐎𝐌𝐁𝐑𝐄 »  ${Bot}
🔰  𝐏𝐑𝐄𝐅𝐈𝐉𝐎 »  𝓜𝓾𝓵𝓽𝓲𝓹𝓻𝓮𝓯𝓲𝓳𝓸
⚡  𝐕𝐄𝐋𝐎𝐂𝐈𝐃𝐀𝐃 »  ${latensi.toFixed(4)} seg
📲  𝐃𝐈𝐒𝐏𝐎𝐒𝐈𝐓𝐈𝐕𝐎 »  ${deviceType}
⏳  𝐄𝐍 𝐋𝐈𝐍𝐄𝐀 »  ${runtime(uptime)}
💾  𝐌𝐄𝐌𝐎𝐑𝐈𝐀 »  ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)}MB / ${Math.round(require('os').totalmem / 1024 / 1024)}MB
👤  𝐔𝐒𝐔𝐀𝐑𝐈𝐎 »  ${pushname}
╚══❖═══════❖══╝
`
Naufra.sendMessage(from, { image: { url: JpgBot }, caption: botinfo }, { quoted: info })
}
break 

case 'botcompleto':
case 'bot':
enviar(`💫 ¿𝙌𝙪𝙞𝙚𝙧𝙚𝙨 𝙪𝙣 𝙗𝙤𝙩 𝙘𝙤𝙢𝙥𝙡𝙚𝙩𝙤 𝙘𝙤𝙣 𝙨𝙪𝙥𝙚𝙧 𝙁𝙪𝙣𝙘𝙞𝙤𝙣𝙚𝙨? 🤖

*[💡]  ᴏɴʟɪɴᴇ 24/7*
*[💡]  sᴏᴘᴏʀᴛᴇ 100% ᴅɪsᴘᴏɴɪʙʟᴇ*
*[💡]  ᴏʀɢᴀɴɪᴄᴇ sᴜ ɢʀᴜᴘᴏ*
*[💡]  ᴀᴅᴍɪɴɪsᴛʀᴇ sᴜ ɢʀᴜᴘᴏ*
*[💡]  ᴘʀᴏᴛᴇᴊᴀ sᴜ ɢʀᴜᴘᴏ*
*[💡]  ᴠᴇᴜʟᴠᴀ sᴜ ɢʀᴜᴘᴏ ᴍᴀs ᴀᴄᴛɪᴠᴏ*

  𝙋𝙍𝙀𝘾𝙄𝙊𝙎 𝙋𝘼𝙍𝘼 𝙀𝙇 𝘼𝙇𝙌𝙐𝙄𝙇𝙀𝙍 𝘿𝙀𝙇 𝘽𝙊𝙏

*┠💵⃟ꦿ〢* ᴘʟᴀɴ ǫᴜɪɴᴄᴇɴᴀʟ (15 dias): USD$ 1,50
    
*┠💵⃟ꦿ〢* ᴘʟᴀɴ ᴍᴇɴsᴜᴀʟ (30 dias): USD$ 2,90 ⭐(ᴍᴀs ᴘᴏᴘᴜʟᴀʀ)

*┠💵⃟ꦿ〢* ᴘʟᴀɴ sᴇᴍᴇsᴛʀᴀʟ (180 dias): USD$ 13,90

*┠💵⃟ꦿ〢* ᴘʟᴀɴ ᴀɴᴜᴀʟ (360 dias): USD$ 28,90

*┠💵⃟ꦿ〢* ʙᴏᴛ ᴘᴇʀᴢᴏɴᴀʟɪᴢᴀᴅᴏ (30 dias): USD$ 5,90 ⭐(ᴘᴏᴘᴜʟᴀʀ)


╚═════❖•ೋ° 🌟 °ೋ•❖═════╝

*__________🔒 𝙋𝙍𝙊𝙏𝙀𝘾𝘾𝙄𝙊𝙉𝙀𝙎 🔒__________*

*[🔐] ANTI-LINK*
*[🔐] ANTI-FAKE*
*[🔐] ANTI-CONTACTO*
*[🔐] ANTI-LOCALIZACION*
*[🔐] ANTI-DOCUMENTO*
*[🔐] ANTI-VIDEO*
*[🔐] ANTI-IMAGEN*
*[🔐] ANTI-AUDIO*
*[🔐] ANTI-VIEWONCE*

*_________🔧 𝙍𝙀𝘾𝙐𝙍𝙎𝙊𝙎 🔧__________*
*[🛠️] ᴄʀᴇᴀʀ sᴛɪᴄᴋᴇʀs*
*[🛠️] ᴅᴇsᴄᴀʀɢᴀʀ ᴍᴜsɪᴄᴀs*
*[🛠️] ᴅᴇsᴄᴀʀɢᴀʀ ᴠɪᴅᴇᴏs*
*[🛠️] ᴀʙʀɪʀ ʏ ᴄᴇʀʀᴀʀ ɢʀᴜᴘᴏ ᴄᴏɴ ᴛɪᴇᴍᴘᴏ*
*[🛠️] ʙᴀɴ ʏ ᴋɪᴄᴋ*
*[🛠️] ᴊᴜᴇɢᴏs*
*[🛠️] ᴄᴏᴍᴀɴᴅᴏs +🔞*


*_________👑 𝘾𝙊𝙉𝙏𝙍𝘼𝙏𝙀 👑__________*
[🔥] *Puedes contratar el bot directamente desde nuestra pagina web oficial*👇
[💬] https://naufrabot.com/`);
break

case 'personalizarbot': {

let texto = `🤖 *PERSONALIZAR NAUFRABOT BASE*

Este bot es *100% editable*, puedes modificarlo completamente a tu gusto.

📚 *Pasos para personalizar el bot*

1️⃣ Cambiar nombre del bot
Edita el nombre en el archivo principal del bot.

2️⃣ Cambiar prefijo
Puedes cambiar el prefijo de comandos fácilmente.

3️⃣ Cambiar mensajes
Todos los mensajes del bot son editables.

4️⃣ Cambiar logo o foto
Puedes poner tu propia imagen o marca.

5️⃣ Agregar o quitar comandos
El bot es modular, puedes modificar las *case*.

6️⃣ Configurar APIs
Algunos comandos necesitan API externa.

7️⃣ Personalizar menú
Puedes editar el menú principal.

🎥 *Tutoriales completos en YouTube*

He creado *más de 10 videos* explicando cómo personalizar el bot paso a paso 👇

📺 YouTube:
https://youtube.com/playlist?list=PLsjiVxv1dUKw1bKCmvj43AuUDYOm8ghPF&si=NB_u_fSGZx0HhggK

Ahí encontrarás guías para:

✔ Personalizar comandos
✔ Modificar funciones
✔ Configurar APIs
✔ Crear nuevos sistemas

🚀 *NAUFRABOT BASE es totalmente personalizable.*

¡Haz tu propia versión del bot!`

await Naufra.sendMessage(from,{ text: texto },{ quoted: info })

}
break


case 'comprarapi': {

let texto = `🌐 *COMPRAR API PARA EL BOT*

Algunos comandos del bot necesitan *API externa* para funcionar correctamente.

Por ejemplo:

📥 Descargas (YouTube, TikTok, Facebook, Instagram, X, MediaFire, APK)
🎨 Stickers con texto (attp) y buscador de stickers
🆕 Stickers con forma (/s -c), navidad, qc, brat y paquetes de stickers
🆕 Ruleta de sorteos, compatibilidad, revisar links, RUC y rastreo
🖼️ Mejorar fotos a HD y quitar fondos
🤖 Inteligencia artificial (ChatGPT, Llama, imágenes con IA)
🌦️ Clima y mareas
🎮 Perfiles y clanes de Free Fire
🏅 Tarjetas de nivel y ship con imagen

Para usar estas funciones necesitas una *API Key*.

🚀 *API oficial de Naufrabot*

Puedes comprar tu API aquí:

🔗 https://api.naufrabot.com

📚 *Pasos para usar la API*

1️⃣ Crear una cuenta en la web  
2️⃣ Comprar tu API Key  
3️⃣ Copiar la API Key  
4️⃣ Pegarla en la configuración del bot  
5️⃣ Reiniciar el bot  

Después de eso los comandos funcionarán correctamente.

✨ *Ventajas de la API*

✔ Respuestas rápidas  
✔ Alta estabilidad  
✔ Muchas funciones disponibles  
✔ Soporte continuo  

🌐 Web oficial:
https://api.naufrabot.com

🚀 *Potencia tu bot con la API oficial de Naufrabot.*`

await Naufra.sendMessage(from,{ text: texto },{ quoted: info })

}
break



// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: REDES SOCIALES Y ENLACES DEL BOT
// ══════════════════════════════════════════════════════════
case 'grupos':
enviar(`🧩 𝙂𝙍𝙐𝙋𝙊 𝙊𝙁𝙄𝘾𝙄𝘼𝙇 𝙋𝘼𝙍𝘼 𝙐𝙎𝘼𝙍 𝙐𝙉 𝘽𝙊𝙏 𝘼𝘾𝙏𝙄𝙑𝙊 24/7 👇

➫https://chat.whatsapp.com/Jd7WKQBsAhkCG4k1SPxK7r?mode=ac_t`);
break

case 'serdueño':
case 'sercreador':
case 'owner':
case 'serowner':
enviar(`*🧩 Mira el siguiente vídeo donde te enseño cómo convertirte en dueño del bot y usar los comandos de owner 👇*

➫https://youtu.be/LugjBfJEoiQ?si=Z-qaGhjNdC-p3fGS`);
break

case 'canal':
case 'canales':
enviar(`𝘾𝙖𝙣𝙖𝙡𝙚𝙨 𝙤𝙛𝙞𝙘𝙞𝙖𝙡𝙚𝙨 𝙥𝙖𝙧𝙖 𝙧𝙚𝙘𝙞𝙗𝙞𝙧:
🌐𝙉𝙤𝙫𝙚𝙙𝙖𝙙𝙚𝙨 
🌐𝙎𝙤𝙧𝙩𝙚𝙤𝙨
🌐𝙄𝙣𝙛𝙤𝙧𝙢𝙖𝙘𝙞𝙤𝙣 
🌐𝘼𝙘𝙩𝙪𝙖𝙡𝙞𝙯𝙖𝙘𝙞𝙤𝙣𝙚𝙨 𝙨𝙤𝙗𝙧𝙚 𝙚𝙡 𝙗𝙤𝙩

*➫ YouTube* 
https://youtube.com/@naufrazapp_bots?si=Ie89Ben9B1Mn-jOU

*➫ Sitio web*
https://naufrabot.com/

*➫ Instagram*
https://www.instagram.com/naufrabot_official?igsh=cXFwemd0b213dWl1

*➫ Tik tok*
https://www.tiktok.com/@naufra.zapp?_t=8lMjEw7d9SX&_r=1

*➫ WhatsApp*
https://whatsapp.com/channel/0029Vaz3WoQ6RGJPJQcMXQ14
`)
break




case 'serbot':
    try {
        const moneybot = `𝗣𝗲𝗻𝘀𝗮𝘀𝘁𝗲 𝗾𝘂𝗲 𝘁𝗲 𝗴𝗲𝗻𝗲𝗿𝗮𝗿𝗶𝗮 𝗲𝗹 𝗖𝗼𝗱𝗶𝗴𝗼 𝗤𝗥, ¿𝗩𝗲𝗿𝗱𝗮𝗱? 😂

𝗟𝗮𝗺𝗲𝗻𝘁𝗮𝗯𝗹𝗲𝗺𝗲𝗻𝘁𝗲, *𝗲𝗻 𝗲𝘀𝘁𝗲 𝗯𝗼𝘁 𝗻𝗼 𝗽𝘂𝗲𝗱𝗲𝘀 𝘀𝗲𝗿 𝘀𝘂𝗯 𝗯𝗼𝘁* 𝗽𝗼𝗿𝗾𝘂𝗲 𝗲𝘀𝗼 𝗰𝗼𝗺𝗽𝗿𝗼𝗺𝗲𝘁𝗲 𝗹𝗼𝘀 𝗿𝗲𝗰𝘂𝗲𝗿𝘀𝗼𝘀 𝗱𝗲𝗹 𝘀𝗲𝗿𝘃𝗶𝗱𝗼𝗿 𝘆 𝗹𝗼 𝗵𝗮𝗰𝗲 𝗺𝗮𝘀 𝗹𝗲𝗻𝘁𝗼.  
𝗦𝗶 𝗿𝗲𝗮𝗹𝗺𝗲𝗻𝘁𝗲 𝗾𝘂𝗲𝗿𝗲𝘀 𝘀𝗲𝗿 𝘀𝘂𝗯 𝗯𝗼𝘁, 𝗽𝘂𝗲𝗱𝗲𝘀 𝗼𝗯𝘁𝗲𝗻𝗲𝗿 𝗺𝗮𝘀 𝗶𝗻𝗳𝗼𝗿𝗺𝗮𝗰𝗶𝗼𝗻 𝗲𝗻 𝗻𝘂𝗲𝘀𝘁𝗿𝗮 𝗽𝗮𝗴𝗶𝗻𝗮 𝘄𝗲𝗯:  
🔗 https://naufrabot.com/subbots/`;

        // Enviar el mensaje final
        await enviar(moneybot);

    } catch (e) {
        console.error(e);
        enviar("Error al procesar el comando.");
    }
break;


//AJUSTES DEL GRUPO


// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: CONFIGURACION DEL GRUPO (bienvenida, ban de grupo, modo admin, antilink, etc.)
// ══════════════════════════════════════════════════════════
// ── 👋 BIENVENIDAS Y DESPEDIDAS (V6: cada una por separado) ──
// /bienvenida 1/0  ·  /despedida 1/0  ·  /setbienvenida texto  ·  /setdespedida texto
// /setfotobienvenida  ·  /setfotodespedida  ·  /resetbienvenida  ·  /resetdespedida
// /probarbienvenida  ·  /probardespedida  ·  /avisosadmin 1/0  ·  /configbienvenida
case 'welcome':
case 'bienvenida':
case 'bienvenidas':
case 'despedida':
case 'despedidas':
case 'bye':
case 'avisosadmin': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin)

const tipoBv = ['despedida', 'despedidas', 'bye'].includes(comando) ? 'despedida'
  : comando === 'avisosadmin' ? 'avisosAdmin' : 'bienvenida'
const nombreBv = { bienvenida: 'La bienvenida', despedida: 'La despedida', avisosAdmin: 'Los avisos de nuevo admin' }[tipoBv]
const cfgBv = Bienvenidas.obtener(from)
const opcion = (args[0] || '').toLowerCase()

if (!['1', '0', 'on', 'off'].includes(opcion)) {
return enviar(`✦ Uso de *${prefixo}${comando}*

${prefixo}${comando} 1 → Activar
${prefixo}${comando} 0 → Desactivar

📌 Estado actual: ${cfgBv[tipoBv] ? '✅ Activado' : '❌ Desactivado'}
⚙️ Mira toda la configuración con *${prefixo}configbienvenida*`)
}

const activar = opcion === '1' || opcion === 'on'
if (cfgBv[tipoBv] === activar) return enviar(`⚠️ ${nombreBv} ya estaba ${activar ? 'activada' : 'desactivada'} en este grupo.`)
Bienvenidas.cambiar(from, { [tipoBv]: activar })
enviar(`${activar ? '✅' : '❌'} ${nombreBv} fue *${activar ? 'ACTIVADA' : 'DESACTIVADA'}* en este grupo.${activar && tipoBv !== 'avisosAdmin' ? `\n\n✏️ Personaliza el texto con *${prefixo}set${tipoBv} tu texto*\n🧪 Pruébala con *${prefixo}probar${tipoBv}*` : ''}`)
}
break

case 'setbienvenida':
case 'setwelcome':
case 'setdespedida':
case 'setbye': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin)
const esBv = comando === 'setbienvenida' || comando === 'setwelcome'
if (!q) return enviar(`✏️ Escribe el nuevo texto de la ${esBv ? 'bienvenida' : 'despedida'}.

*Variables que puedes usar:*
• {usuario} → menciona a la persona
• {grupo} → nombre del grupo
• {miembros} → cantidad de miembros
• {descripcion} → descripción del grupo
• {hora} · {fecha}

*Ejemplo:*
${prefixo}${comando} ${esBv ? 'Hola {usuario} 👋 bienvenido a {grupo}, ya somos {miembros}!' : 'Adiós {usuario} 👋 te extrañaremos en {grupo}'}`)
Bienvenidas.cambiar(from, esBv ? { textoBienvenida: q } : { textoDespedida: q })
enviar(`✅ Texto de ${esBv ? 'bienvenida' : 'despedida'} guardado.\n🧪 Pruébalo con *${prefixo}probar${esBv ? 'bienvenida' : 'despedida'}*`)
}
break

case 'resetbienvenida':
case 'resetdespedida': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin)
const esBv = comando === 'resetbienvenida'
Bienvenidas.cambiar(from, esBv ? { textoBienvenida: '', imagenBienvenida: '' } : { textoDespedida: '', imagenDespedida: '' })
enviar(`♻️ La ${esBv ? 'bienvenida' : 'despedida'} volvió al texto e imagen por defecto.`)
}
break

case 'setfotobienvenida':
case 'setfotodespedida': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin)
const esBv = comando === 'setfotobienvenida'
const campo = esBv ? 'imagenBienvenida' : 'imagenDespedida'
if ((args[0] || '').toLowerCase() === 'quitar') {
  Bienvenidas.cambiar(from, { [campo]: '' })
  return enviar('♻️ Imagen quitada, se usará la imagen por defecto.')
}
const bufImg = await obtenerImagenDelMensaje()
if (!bufImg) return enviar(`🖼️ Envía o responde a una imagen con *${prefixo}${comando}*\n\n📌 Esta imagen se usa cuando el usuario no tiene foto de perfil.\n🗑️ Para quitarla: *${prefixo}${comando} quitar*`)
try {
  enviar('⏳ Guardando imagen...')
  const urlImg = await subirImagen(bufImg)
  Bienvenidas.cambiar(from, { [campo]: urlImg })
  enviar(`✅ Imagen de ${esBv ? 'bienvenida' : 'despedida'} guardada.`)
} catch (e) {
  console.log(e)
  enviar('❌ No se pudo subir la imagen, intenta de nuevo.')
}
}
break

case 'probarbienvenida':
case 'testwelcome':
case 'probardespedida':
case 'testbye': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins && !isOwner) return enviar(respuesta.admin)
const esBv = comando === 'probarbienvenida' || comando === 'testwelcome'
const cfgBv = Bienvenidas.obtener(from)
const datosBv = { usuario: '@' + sender.split('@')[0], grupo: groupName, miembros: groupMembers.length, descripcion: groupDesc }
const textoBv = Bienvenidas.rellenar((esBv ? cfgBv.textoBienvenida : cfgBv.textoDespedida) || (esBv ? Bienvenidas.TEXTO_BIENVENIDA : Bienvenidas.TEXTO_DESPEDIDA), datosBv)
const imgBv = await Bienvenidas.fotoDe(Naufra, [sender], esBv ? cfgBv.imagenBienvenida : cfgBv.imagenDespedida)
await Bienvenidas.enviarConImagen(Naufra, from, imgBv, textoBv, [sender])
if (!(esBv ? cfgBv.bienvenida : cfgBv.despedida)) enviar(`ℹ️ Así se verá. Ojo: todavía está *desactivada*, actívala con *${prefixo}${esBv ? 'bienvenida' : 'despedida'} 1*`)
}
break

case 'configbienvenida':
case 'configdespedida': {
if (!isGroup) return enviar(respuesta.grupos)
const c = Bienvenidas.obtener(from)
enviar(`⚙️ *BIENVENIDAS EN ${groupName}*

👋 Bienvenida: ${c.bienvenida ? '✅ Activada' : '❌ Desactivada'}
🚪 Despedida: ${c.despedida ? '✅ Activada' : '❌ Desactivada'}
👑 Avisos de admin: ${c.avisosAdmin ? '✅ Activados' : '❌ Desactivados'}

✏️ Texto bienvenida: ${c.textoBienvenida ? 'personalizado' : 'por defecto'}
✏️ Texto despedida: ${c.textoDespedida ? 'personalizado' : 'por defecto'}
🖼️ Imagen bienvenida: ${c.imagenBienvenida ? 'personalizada' : 'por defecto'}
🖼️ Imagen despedida: ${c.imagenDespedida ? 'personalizada' : 'por defecto'}

*Comandos:*
${prefixo}bienvenida 1/0
${prefixo}despedida 1/0
${prefixo}avisosadmin 1/0
${prefixo}setbienvenida texto
${prefixo}setdespedida texto
${prefixo}setfotobienvenida (responde a una imagen)
${prefixo}setfotodespedida (responde a una imagen)
${prefixo}probarbienvenida · ${prefixo}probardespedida
${prefixo}resetbienvenida · ${prefixo}resetdespedida`)
}
break


case 'bangp':{
  if (!isGroup) return  
  if(!isOwner) return enviar(respuesta.miowner)
  if(!isBanGp) { // antes estaba al revés
    const JsonGp = './settings/Grupo/Json/grupo.json';
    bngp.push(from)
    fs.writeFileSync(JsonGp, JSON.stringify(bngp));
    enviar('✅ GRUPO BANEADO EXITOSAMENTE')
  } else {
    enviar('⚠️ El GRUPO YA SE ENCUENTRA BANEADO')
  }
}
break

case 'unbangp':{
  if (!isGroup) return  
  if(!isOwner) return enviar(respuesta.miowner)
  if(isBanGp) { // antes también estaba al revés
    const JsonGp = './settings/Grupo/Json/grupo.json';
    bngp = bngp.filter(g => g !== from)
    fs.writeFileSync(JsonGp, JSON.stringify(bngp));
    enviar('✅ GRUPO DESBANEADO EXITOSAMENTE')
  } else {
    enviar('⚠️ El GRUPO YA SE ENCUENTRA DESBANEADO')
  }
}
break



case 'todos':
case 'revivir':
  if(!isReg) return enviar(respuesta.registro)
if(!isGroup) return enviar('Es enserio invocar en un chat , te violo tu tio verdad')
if(!isGroupAdmins) return enviar(respuesta.admin) 
members_id = []
teks = (args.length > 1) ? body.slice(8).trim(): ''
teks += `𝐓𝐎𝐓𝐀𝐋 : ${groupMembers.length}\n`
nu = 0
for (let mem of groupMembers) {
nu += 1
teks += ` ➫[${nu.toString()}] @${mem.id.split('@')[0]}\n`
members_id.push(mem.id)
}
mentions(`
🗣️💬 ❝¡𝑳𝑳𝒂𝒎𝒂𝒅𝒂 𝒂 𝒕𝒐𝒅𝒐 𝑬𝒍 𝑴𝒖𝒏𝒅𝒐!❞ \n\n➫ ${teks}
`, members_id, true)
break


case 'anuncio':{
if(!isGroup) return enviar('Es enserio invocar en un chat , te violo tu tio verdad')
if(!isGroupAdmins) return enviar(respuesta.admin) 
men = []
num = 0
teks = `
🗣💬 ❝𝑨𝒕𝒆𝒏𝒄𝒊𝒐𝒏 𝒂 𝒆𝒔𝒕𝒆 𝑨𝒏𝒖𝒏𝒄𝒊𝒐.❞
 👉 ❝ ${q} ❞ 👈 
\n`
for(let m of groupMembers){
num +=1 
teks += `• [${num.toString()}] @${m.id.split('@')[0]}\n`
men.push(m.id)
}
mentions(teks,men,true)
}
break 


case 'modoadmin': {
  if (!isGroup) return enviar("⚠️ Este comando solo se puede usar en grupos.");
  if (!isGroupAdmins) return enviar("🚫 Solo los administradores pueden cambiar este modo.");
  
  const JsonModoAdmin = './settings/Grupo/Json/modo_admin.json';
  let modoAdmin = JSON.parse(fs.readFileSync(JsonModoAdmin));

  const estado = args[0]; // puede ser "1" o "0"

  if (!estado) return enviar("🧩 Usa el comando correctamente:\n\n*modoadmin 1* → Activar modo admin\n*modoadmin 0* → Desactivar modo admin");

  if (estado === "1") {
    if (!modoAdmin.includes(from)) {
      modoAdmin.push(from);
      fs.writeFileSync(JsonModoAdmin, JSON.stringify(modoAdmin, null, 2));
      enviar("✅ *Modo admin activado* — Ahora solo los administradores pueden usar el bot en este grupo.");
    } else {
      enviar("⚠️ El modo admin ya estaba activado en este grupo.");
    }
  } 
  
  else if (estado === "0") {
    if (modoAdmin.includes(from)) {
      modoAdmin = modoAdmin.filter(g => g !== from);
      fs.writeFileSync(JsonModoAdmin, JSON.stringify(modoAdmin, null, 2));
      enviar("🟢 *Modo admin desactivado* — Todos los miembros pueden usar el bot nuevamente.");
    } else {
      enviar("⚠️ El modo admin ya estaba desactivado en este grupo.");
    }
  } 
  
  else {
    enviar("❌ Solo puedes usar *1* para activar o *0* para desactivar.");
  }
}
break;



case 'hidetag' :
case 'notify' :
  if(!isReg) return enviar(respuesta.registro)
  if(!isGroupAdmins) return enviar(respuesta.admin)
if(!q) return enviar('Digite un texto ejemplo !notify hola hermanos 🔥')
if(!isGroup) return enviar('Enserio , hidetag en un chat')
if(!isBotGroupAdmins) return enviar("El bot necesita ser administrador")
			var group = await Naufra.groupMetadata(from)
			var member = group['participants']
			var mem = []
			member.map(adm => {
			mem.push(adm.id.replace('c.us', 's.whatsapp.net'))
			})
			var optionshidetag = {
			text : q,
			contextInfo: { mentionedJid: mem },
			quoted: info
			}
			Naufra.sendMessage(from, optionshidetag)
			break


case 'kick' :
case 'ban' :
case 'largate' :{
if (!isGroup) return  
if(!isGroupAdmins) return enviar(respuesta.admin)
if(!isBotGroupAdmins) return enviar (respuesta.botadmin)
let mentioned = obtenerMencionado(info);

    if (!mentioned) return enviar("⚠️ Debes mencionar a alguien para usar este comando.");

if(mentioned === BotNumber || mentioned === owner) return enviar('🤨')
await Naufra.groupParticipantsUpdate(from, [mentioned] , 'remove')
enviar('Accion realizada exitosamente')
}
break 


case 'mute': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins) return enviar(respuesta.admin)
if (!isBotGroupAdmins) return enviar(respuesta.botadmin)

let usuarios = []

if (info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0) {
    usuarios = info.message.extendedTextMessage.contextInfo.mentionedJid
} else if (info.message?.extendedTextMessage?.contextInfo?.participant) {
    usuarios = [info.message.extendedTextMessage.contextInfo.participant]
} else {
    return enviar(`📍 Menciona o responde al usuario que deseas silenciar.

> • Ejemplo:
${prefixo}mute @usuario 30m

> • Tiempo:
30s = segundos
30m = minutos
1h = horas
1d = días`)
}

const tiempo = args[args.length - 1]

if (!tiempo)
    return enviar(`❌ Debes indicar el tiempo.\n\nEjemplo:\n${prefixo}mute @usuario 30m`)

const match = tiempo.match(/^(\d+)([smhd])$/i)

if (!match)
    return enviar('❌ Formato inválido.\n\nEjemplos:\n30s\n30m\n1h\n2d')

const cantidad = Number(match[1])
const unidad = match[2].toLowerCase()

let ms = 0
let textoTiempo = ''

switch (unidad) {
    case 's':
        ms = cantidad * 1000
        textoTiempo = `${cantidad} segundo${cantidad > 1 ? 's' : ''}`
        break
    case 'm':
        ms = cantidad * 60000
        textoTiempo = `${cantidad} minuto${cantidad > 1 ? 's' : ''}`
        break
    case 'h':
        ms = cantidad * 3600000
        textoTiempo = `${cantidad} hora${cantidad > 1 ? 's' : ''}`
        break
    case 'd':
        ms = cantidad * 86400000
        textoTiempo = `${cantidad} día${cantidad > 1 ? 's' : ''}`
        break
}

let groupData = muted.find(g => g.jid === from)

if (!groupData) {
    groupData = { jid: from, numbers: [], untils: {} }
    muted.push(groupData)
}

let mensajeMute = ''

for (const user of usuarios) {

    if (!groupData.numbers.includes(user))
        groupData.numbers.push(user)

    if (!groupData.untils)
        groupData.untils = {}

    groupData.untils[user] = Date.now() + ms

    mensajeMute += `🔇 *@${user.split('@')[0]}* fue silenciado durante *${textoTiempo}* por *@${sender.split('@')[0]}*\n`
}

fs.writeFileSync('./settings/Grupo/Json/muted.json', JSON.stringify(muted, null, 2))

mensajeMute += '\n• Todos sus mensajes serán eliminados hasta que termine el tiempo.'

await Naufra.sendMessage(from,{
    text: mensajeMute,
    mentions:[...usuarios,sender]
},{quoted:info})

}
break

case 'desmute': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins) return enviar(respuesta.admin)
if (!isBotGroupAdmins) return enviar(respuesta.botadmin)

let usuariosD = []

if (info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0) {
    usuariosD = info.message.extendedTextMessage.contextInfo.mentionedJid
} else if (info.message?.extendedTextMessage?.contextInfo?.participant) {
    usuariosD = [info.message.extendedTextMessage.contextInfo.participant]
} else {
    return enviar("❌ Menciona o responde al usuario que deseas desilenciar.")
}

let groupDataD = muted.find(g => g.jid === from)

if (!groupDataD) return enviar("⚠️ No hay usuarios silenciados.")

let mensajeDesmute = ""

for (let user of usuariosD) {
    let index = groupDataD.numbers.indexOf(user)
    if (index !== -1) {
        groupDataD.numbers.splice(index, 1)
        if (groupDataD.untils) delete groupDataD.untils[user]
        mensajeDesmute += `🔊 *@${user.split('@')[0]}* fue desilenciado por *@${sender.split('@')[0]}*\n`
    }
}

fs.writeFileSync('./settings/Grupo/Json/muted.json', JSON.stringify(muted, null, 2))

mensajeDesmute += '\n–\n• Ahora puedes hablar libremente.'

await Naufra.sendMessage(from, {
    text: mensajeDesmute,
    mentions: [...usuariosD, sender]
}, { quoted: info })

}
break

case 'sorteo': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins) return enviar(respuesta.admin)
if (!q) return enviar(`Escribe algo después del comando, por ejemplo: ${prefixo}sorteo 100 Rupias`)

try {
    const metadatam = await Naufra.groupMetadata(from)
    const participantes = metadatam.participants
    const ganador = participantes[Math.floor(Math.random() * participantes.length)]

    const textoSorteo = `🎉 ¡Felicitaciones al ganador del sorteo: *${q}*!\n\n🥳 *Ganador:* @${ganador.id.split('@')[0]}`

    await Naufra.sendMessage(from, {
        text: textoSorteo,
        mentions: [ganador.id]
    }, { quoted: info })

} catch (e) {
    console.log('Error en sorteo:', e)
    enviar('Ocurrió un error, intenta de nuevo :/')
}
}
break

     



// ⚙️ Comando para activar/desactivar antilink
case 'antilink':
  if (!isGroupAdmins) return enviar(respuesta.admin)
  if (!isBotGroupAdmins) return enviar(respuesta.botadmin)
  if (args.length < 1) return enviar(`𝐃𝐈𝐆𝐈𝐓𝐄 𝟏 𝐏𝐀𝐑𝐀 𝐀𝐂𝐓𝐈𝐕𝐀𝐑 𝐘 𝟎 𝐏𝐀𝐑𝐀 𝐃𝐄𝐒𝐀𝐂𝐓𝐈𝐕𝐀𝐑`)

  if (Number(args[0]) === 1) {
    if (isAntiLink) return enviar('✅ El antilink ya está activado en este grupo')
    antilink.push(from)
    fs.writeFileSync('./settings/Grupo/Json/antilink.json', JSON.stringify(antilink, null, 2))
    enviar('✅ ● ️𝐀𝐍𝐓𝐈𝐋𝐈𝐍𝐊 𝐀𝐂𝐓𝐈𝐕𝐀𝐃𝐎 ● ️')
  } 
  else if (Number(args[0]) === 0) {
    if (!isAntiLink) return enviar('❌ El antilink ya está desactivado en este grupo')
    const index = antilink.indexOf(from)
    antilink.splice(index, 1)
    fs.writeFileSync('./settings/Grupo/Json/antilink.json', JSON.stringify(antilink, null, 2))
    enviar('❌ ● ️𝐀𝐍𝐓𝐈𝐋𝐈𝐍𝐊 𝐃𝐄𝐒𝐀𝐂𝐓𝐈𝐕𝐀𝐃𝐎 ● ️')
  } 
  else {
    enviar(`𝐃𝐈𝐆𝐈𝐓𝐄 𝟏 𝐏𝐀𝐑𝐀 𝐀𝐂𝐓𝐈𝐕𝐀𝐑 𝐘 𝟎 𝐏𝐀𝐑𝐀 𝐃𝐄𝐒𝐀𝐂𝐓𝐈𝐕𝐀𝐑`)
  }
break;


case 'grupo': {

if (!isGroup) return enviar(respuesta.grupos)
if (!isGroupAdmins) return enviar(respuesta.admin)
if (!isBotGroupAdmins) return enviar(respuesta.botadmin)

if (!args[0]) {
return enviar(`⚙️ *Configuración del grupo*

Usa:
• */grupo abrir* → Abrir el grupo
• */grupo cerrar* → Cerrar el grupo`)
}

if (args[0] === 'abrir') {

await Naufra.groupSettingUpdate(from, 'not_announcement')

enviar(`🟢 *GRUPO ABIERTO*

Ahora todos los miembros pueden enviar mensajes.`)

} else if (args[0] === 'cerrar') {

await Naufra.groupSettingUpdate(from, 'announcement')

enviar(`🔒 *GRUPO CERRADO*

Solo los administradores pueden enviar mensajes.`)

} else {

enviar(`⚠️ Opción inválida

Usa:
• */grupo abrir*
• */grupo cerrar*`)
}

}
break


// STICKERS 

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: STICKERS
// ══════════════════════════════════════════════════════════
case 'stickersonido':
case 'stickeraudio':
case 'saudio':
case 'ssonido':
case 'stickersound': {
  if (!isReg) return enviar(respuesta.registro)
  if (coins < 1) return enviar(respuesta.coins)
  try {
    const hecho = await require('./settings/lib/stickersonido.js').iniciar({ naufra: Naufra, info, from, reply: enviar, prefix: prefixo, pushname, botName: Bot })
    if (hecho) { await addXp(sender, 1); await delkoin(sender, 1) }
  } catch (e) { console.log('[stickersonido]', e); enviar('❌ No pude crear el sticker con sonido.') }
}
break

case 's':
case 'sticker':
  if(!isReg) return enviar(respuesta.registro)
  if(coins < 1) return enviar(respuesta.coins)
// 🎨 V8: sticker con forma (/s -c círculo, /s -v corazón… ver /formas). Lo hace la API.
if (require('./fuction/api/stickerapi.js').tieneOpciones(args)) {
  if (!tieneApiKey()) return enviar(`🔑 Los stickers con forma usan la API oficial.
Consigue tu clave en https://api.naufrabot.com y ponla con *${prefixo}setclave TU_CLAVE*`)
  const foto = await obtenerImagenDelMensaje()
  if (!foto) return enviar(`🎨 Responde a una *foto* con *${prefixo}s -c* (círculo), *${prefixo}s -v* (corazón)…
Mira todas: *${prefixo}formas*`)
  ctxApi().reagir(from, '🎨')
  try {
    await require('./fuction/api/stickerapi.js').forma({ naufra: Naufra, from, info, imagen: foto, args, apikey: NAUFRA_KEY, pack: Bot, autor: pushname })
    await addXp(sender, 1); await delkoin(sender, 1)
  } catch (e) { enviar('❌ No pude hacer el sticker: ' + e.message) }
  break
}
// 👁️ STICKER DE VISTA ÚNICA (y de fotos/videos de chats con mensajes temporales)
// Los formatos nuevos de vista única no traen "viewOnceMessageV2", por eso antes /s no los veía.
{
  const ctxS = info.message?.extendedTextMessage?.contextInfo
  const citadoVU = ctxS?.quotedMessage ? VU.extraer(ctxS.quotedMessage) : null
  const propioVU = VU.extraer(info.message)
  const sel = citadoVU && (citadoVU.vistaUnica || !propioVU) ? { m: citadoVU, id: ctxS.stanzaId, msg: ctxS.quotedMessage, autor: ctxS.participant } : null
  if (sel && (sel.m.vistaUnica || (sel.m.tipo !== 'sticker' && !RSMtieneMediaNormal(ctxS.quotedMessage)))) {
    try {
      const r = await VU.obtener(Naufra, sel.id, sel.msg, from, sel.autor)
      if (r?.noEntregada) return enviar(VU.explicarFallo(r, prefixo, isOwner))
      if (!r?.buffer) return enviar('⌛ No pude recuperar esa vista única (ya la abrieron o pasó mucho tiempo).\n💡 Un admin puede activar *' + prefixo + 'x9visuunica 1* para que el bot las guarde al llegar.')
      const packVU = `\n👑 Dueño 👑\n ✅Naufra\n⭐𝐂𝐫𝐞𝐚𝐝𝐨 𝐩𝐨𝐫 :\n ${pushname} `
      const authorVU = ` \n🤖 𝐁𝐨𝐭 🤖\n ⃟NaufraBot\n💐 𝐆𝐫𝐮𝐩𝐨💐\n${groupName} `
      if (r.tipo === 'image') {
        enviar('👁️ Creando sticker de la vista única…')
        const st = await sendImageAsSticker2(Naufra, from, r.buffer, info, { packname: packVU, author: authorVU })
        await DLT_FL(st)
      } else if (r.tipo === 'video') {
        if (Number(sel.m.media?.seconds || 0) > 10) return enviar('⏲️ El video de vista única dura más de 10 segundos.')
        enviar('👁️ Creando sticker de la vista única…')
        const st = await sendVideoAsSticker2(Naufra, from, r.buffer, info, { packname: packVU, author: authorVU })
        await DLT_FL(st)
      } else return enviar('❌ Solo puedo hacer stickers de fotos o videos.')
      await addXp(sender, 1)
      await delkoin(sender, 1)
    } catch (e) {
      console.log('❌ Sticker de vista única:', e)
      enviar('❌ No pude crear el sticker de esa vista única.')
    }
    break
  }
}
var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage
var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage
if(boij2){
enviar(`Creando tu sticker supere un poco ❤️`)
var pack = `
👑 Dueño 👑
 ✅Naufra
⭐𝐂𝐫𝐞𝐚𝐝𝐨 𝐩𝐨𝐫 :
 ${pushname} `
var author2 = ` 
🤖 𝐁𝐨𝐭 🤖
 ⃟NaufraBot
💐 𝐆𝐫𝐮𝐩𝐨💐
${groupName} `
owgi = await getFileBuffer(boij2, 'image')
let encmediaa = await sendImageAsSticker2(Naufra, from, owgi, info, { packname:pack, author:author2})
await DLT_FL(encmediaa)
await addXp(sender,1)
await delkoin(sender,1)
} else if(boij && boij.seconds < 11){
enviar(`Creando tu Sticker ${pushname}`)
var pack = `
👑 Dueño 👑
 ✅Naufra
⭐𝐂𝐫𝐞𝐚𝐝𝐨 𝐩𝐨𝐫 :
 ${pushname} `
var author2 = ` 
🤖 𝐁𝐨𝐭 🤖
 ⃟NaufraBot
💐 𝐆𝐫𝐮𝐩𝐨💐
${groupName} `
owgi = await getFileBuffer(boij, 'video')
let encmedia = await sendVideoAsSticker2(Naufra, from, owgi, info, { packname:pack, author:author2})
await DLT_FL(encmedia)
await addXp(sender,1)
await delkoin(sender,1)
} else {
return enviar(`Marque una imagen o \nUn vídeo máximo de 10 segundos ⏲️`)
}
break

///Nesecitas clave API//
case "attp":
case "attp2":
case "attp3":
case "attp4":
case "attp5":
case "attp6":
if(!isReg) return enviar(respuesta.registro)
if (!q) return enviar("Coloca un texto o emoji después del comando")

{
// ✅ V6: antes usaba "messagesC" (que incluía el prefijo, ej: "/attp") y la API fallaba
const urlAttp = `${APINAUFRA}/api/${comando}?text=${encodeURIComponent(q)}&apikey=${NAUFRA_KEY}`

// Descarga el sticker con axios y reintenta hasta 3 veces. Antes se usaba
// node-fetch, que tira "Premature close" si la conexión se corta a la mitad
// (pasa mucho en Termux con datos móviles o cuando la API tarda en generarlo).
let bufAttp = null
let errorApi = ''
for (let intento = 1; intento <= 3 && !bufAttp; intento++) {
  try {
    const r = await axios.get(urlAttp, { responseType: 'arraybuffer', timeout: 60000 })
    const tipo = String(r.headers['content-type'] || '')
    if (tipo.includes('json') || tipo.includes('text')) {
      // La API respondió con un mensaje (clave inválida, sin peticiones, etc.)
      let j = {}
      try { j = JSON.parse(Buffer.from(r.data).toString()) } catch { j = { mensaje: Buffer.from(r.data).toString().slice(0, 150) } }
      errorApi = j.mensaje || j.message || j.error || j.msg || 'respuesta inválida'
      break
    }
    bufAttp = Buffer.from(r.data)
  } catch (e) {
    if (e.response && e.response.status && e.response.status < 500) {
      let j = {}
      try { j = JSON.parse(Buffer.from(e.response.data).toString()) } catch {}
      errorApi = j.mensaje || j.message || j.error || `código ${e.response.status}`
      break
    }
    console.log(`⚠️ attp intento ${intento} falló:`, e.code || e.message)
    if (intento < 3) await sleep(1500 * intento)
  }
}

if (bufAttp) {
  await Naufra.sendMessage(from, { sticker: bufAttp }, { quoted: info })
} else if (errorApi) {
  enviar(`❌ La API respondió: *${errorApi}*\n\n🔑 Revisa tu clave con *${prefixo}miapi*`)
} else {
  // Último intento: que WhatsApp (Baileys) descargue el sticker por su cuenta
  try {
    await Naufra.sendMessage(from, { sticker: { url: urlAttp } }, { quoted: info })
  } catch (e) {
    console.log('❌ Error attp:', e.code || e.message)
    enviar("❌ No se pudo crear el sticker, la API tardó demasiado. Intenta de nuevo en unos segundos.")
  }
}
}

break



case 'ship': {
if(!isReg) return enviar(respuesta.registro)
if (!isGroup) return enviar('solo disponible en grupos')

if (!info.message?.extendedTextMessage?.contextInfo?.mentionedJid || 
info.message.extendedTextMessage.contextInfo.mentionedJid.length < 2)
return enviar('💞 Menciona a dos personas para calcular su *nivel de amor* 💘')

const users = info.message.extendedTextMessage.contextInfo.mentionedJid

const user1 = users[0]
const user2 = users[1]

const loveRate = Math.floor(Math.random() * 100) + 1

let foto1, foto2

try {
foto1 = await Naufra.profilePictureUrl(user1, 'image')
} catch {
foto1 = 'https://i.postimg.cc/VkqDjMdJ/75499-coraz-el-dia-de-san-valentin-amor-corazon-de-amor-x750.jpg'
}

try {
foto2 = await Naufra.profilePictureUrl(user2, 'image')
} catch {
foto2 = 'https://i.postimg.cc/VkqDjMdJ/75499-coraz-el-dia-de-san-valentin-amor-corazon-de-amor-x750.jpg'
}

const fondo = 'https://telegra.ph/file/394705b02d10509c435cf.jpg'

const shipImg = `${APINAUFRA}/api/canvas/ship?apikey=${NAUFRA_KEY}&foto1=${encodeURIComponent(foto1)}&foto2=${encodeURIComponent(foto2)}&fundo=${encodeURIComponent(fondo)}&mat=${loveRate}`

await Naufra.sendMessage(from, {
image: { url: shipImg },
caption: `💘 *𝐂𝐀𝐋𝐂𝐔𝐋𝐀𝐃𝐎𝐑 𝐃𝐄 𝐀𝐌𝐎𝐑* 💘

@${user1.split('@')[0]} 💖 @${user2.split('@')[0]}

• *${loveRate}% de Amor Eterno* 🌹`,
mentions: [user1, user2]

}, { quoted: info })

}
break

                
                
                case 'emojimix': {
    if (!isReg) return enviar(respuesta.registro);
    if (coins < 1) return enviar(respuesta.coins);

    if (!q) return enviar(`
🔁𝑪𝒐𝒎𝒃𝒊𝒏𝒂 𝒆𝒎𝒐𝒋𝒊𝒔 𝒚 𝒅𝒆𝒔𝒄𝒖𝒃𝒓𝒆 𝒏𝒖𝒆𝒗𝒂𝒔 𝒄𝒓𝒆𝒂𝒄𝒊𝒐𝒏𝒆𝒔‼️
☑️𝑬𝒔𝒄𝒓𝒊𝒃𝒆 𝒆𝒍 𝒄𝒐𝒎𝒂𝒏𝒅𝒐 𝒂𝒔í:
👉 *!emojimix 😊+😂*`);

    enviar('`🔁 𝑴𝒆𝒛𝒄𝒍𝒂𝒏𝒅𝒐...`');

    try {
        let [emoji1, emoji2] = q.split`+`;
        var em = await fetchJson(`https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&
            contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`);
        
        for (let res of em.results) {
            let templateMessage = {
                image: { url: `${res.url}`, quoted: info }
            };
            Naufra.sendMessage(from, templateMessage, { quoted: info });

            // Reducir 1 moneda y agregar 1 de experiencia
            await delkoin(sender, 1);
            await addXp(sender, 1);
        }
        
    } catch (err) {
        enviar('❌ Ocurrió un error, intenta con otros emojis.');
        console.log(err);
    }
}
break;


///////////////////HERRAMIENTAS///////////


// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: HERRAMIENTAS (convertir audio/imagen, calculadora, IA, buscar en YouTube)
// ══════════════════════════════════════════════════════════
case 'amp3':
case 'tomp3':
  if(!isReg) return enviar(respuesta.registro)
if(!isQuotedVideo) return enviar (`[❗] ${sender.split('@')[0]}, Marque un video `)
enviar('`Creando....`')
tomp = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage , 'video')
	Naufra.sendMessage(from,{audio :  tomp, mimetype: 'audio/mpeg'},{ quoted: info })		
		await addXp(sender,6)
		await delkoin(sender,3)
				break 
				
		
  case 'toimg':
  if(!isReg) return enviar(respuesta.registro)
if(!isQuotedSticker) return enviar('[❗]• 𝗠𝗔𝗥𝗤𝗨𝗘 𝗨𝗡 𝗦𝗧𝗜𝗖𝗞𝗘𝗥 •')
try {
enviar('`Creando....`')
buff = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
Naufra.sendMessage(from, {image: buff , caption : ` [❗] *${pushname}*, Aquí tienes tu pedido `},{quoted : info }).catch(e => {
console.log(e);
enviar('Nose pudo convertir a imagen verifica que sea un sticker y no un gif ❌')
})
await addXp(sender,3)
await delkoin(sender,2)
} catch {
enviar('ocurrio un error ')
}
break




//nesecitas api
case 'gpt': case 'gpt4': case 'openai': case 'chatgpt':
case 'ia': {

  if (!q) return enviar('❌ Escribe una pregunta');

  try {
  
    const apiURL = `${APINAUFRA}/chatgpt?apikey=${NAUFRA_KEY}&prompt=${encodeURIComponent(q)}&t=${Date.now()}`;

    const data = await fetchJson(apiURL);

    const mensaje = `🤖 *ChatGPT*\n\n${data.respuesta}`;

    await Naufra.sendMessage(from, { text: mensaje }, { quoted: info });

  } catch (e) {
    console.log("ERROR IA:", e);
    enviar('❌ Error usando la IA');
  }

}
break;

//nesecita API 

case 'ytsearch': {

    if (!q) return enviar('❌ Escribe un nombre para buscar en YouTube');

    
    try {

        
        const apiURL = `${APINAUFRA}/ytsearch?apikey=${NAUFRA_KEY}&q=${encodeURIComponent(q.trim())}`;

        console.log("🔗 Llamando a API:", apiURL);

        const apiData = await fetchJson(apiURL);

        if (!apiData || !apiData.status)
            return enviar('❌ No se pudo obtener respuesta válida de la API');

        if (!apiData.resultados || !Array.isArray(apiData.resultados))
            return enviar('❌ La API devolvió datos inválidos');

        if (apiData.resultados.length === 0)
            return enviar('❌ No se encontraron resultados');

        const firstVideo = apiData.resultados[0];

        let text = `「✦」Resultados para *${q.trim()}*\n\n`;

        for (const video of apiData.resultados) {

            text += `❀ *${video.title}*\n`;
            text += `> ✐ Canal » *${video.author}*\n`;
            text += `> ⴵ Duración » *${video.duration}*\n`;
            text += `> 👁 Visitas » *${video.views.toLocaleString()}*\n`;
            text += `> 🜸 Link » _${video.url}_\n\n`;
        }

        await Naufra.sendMessage(from, {
            image: { url: firstVideo.thumbnail },
            caption: text.trim()
        }, { quoted: info });

    } catch (e) {
        console.log("❌ ERROR YTSEARCH CASE:", e);
        enviar('❌ Error buscando videos en YouTube');
    }

}
break;


//Economía niveles y experiencia 


// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: ECONOMIA, NIVELES Y JUEGOS (perfil, minar, ruleta, pescar, tienda, ship, etc.)
// ══════════════════════════════════════════════════════════
case 'perfil' : case 'cartera' : {

if(!isReg) return enviar(respuesta.registro)

var saldo = MoneyOfSender(sender)
const Xp = xpOfsender(sender)
const Mnv = levelOfsender(sender)
const Rxxp = Rxp(sender)
const myrep2 = repUser(sender)
const Xpnull = Rxxp - 1000

if(Xp === null) return addXp(sender,Xpnull)

let foto

try {
foto = await Naufra.profilePictureUrl(sender, 'image')
} catch {
foto = 'https://i.postimg.cc/85NsPp8j/20260131-152616.jpg'
}

const Mp = `
╔══✦❖【 𝑻𝒖 𝑷𝒆𝒓𝒇𝒊𝒍 】❖✦══╗
🏷️  𝐍𝐨𝐦𝐛𝐫𝐞      »  @${sender.split('@')[0]}
⚔️  𝐑𝐚𝐧𝐠𝐨       »  ${Mlevel}
👑  𝐑𝐞𝐩𝐮𝐭𝐚𝐜𝐢𝐨́𝐧  »  ${myrep2}
💰  𝐃𝐢𝐧𝐞𝐫𝐨     »  ₹${saldo} 𝐑𝐮𝐩𝐢𝐚𝐬
📈  𝐍𝐢𝐯𝐞𝐥       »  ${Mnv} ➜ ${Mnv + 1}
📚  𝐄𝐗𝐏         »  ${Xp} / ${Rxxp + 1000}
╚══✦❖【 𝐏𝐫𝐨𝐠𝐫𝐞𝐬𝐨 】❖✦══╝
▰▰ ${Mrxp} ▰▰
`

await Naufra.sendMessage(from,{
image: { url: foto },
caption: Mp,
mentions: [sender]
},{ quoted: info })

}
break
//comando tragamonedas 
case 'tragamonedas':
case 'tragamoneda':
if (!isReg) return enviar("Debes registrarte para jugar.");
const apuestas = 1; // Coste por jugar
if (coins < apuestas) return enviar("No tienes suficientes Coins 🪙 para jugar.");

const ahora = Date.now();
const tiempoGuardado = timeClaimTraga(sender) || 0;
const tiempoRestante = tiempoGuardado - ahora;

if (tiempoRestante > 0) {
    return await enviar(`[❗] 𝙴𝚂𝙿𝙴𝚁𝙴 ${runtime(tiempoRestante / 1000)} para volver a jugar.`);
} else {
    const espera = 8 * 60 * 60 * 1000; // 8 horas
    await addClaimTraga(sender, espera);
}


// Restar una moneda por jugar
await delkoin(sender, apuestas);

// Lista de símbolos para la tragamonedas
const simbolos = ['🥕', '🐰', '🐸', '🦊', '🐱', '🍋', '🔔', '🍒', '🍉', '🍌'];

// Generar filas aleatorias
const obtenerFila = () => [
    simbolos[Math.floor(Math.random() * simbolos.length)],
    simbolos[Math.floor(Math.random() * simbolos.length)],
    simbolos[Math.floor(Math.random() * simbolos.length)]
];

// Generar las tres filas
const filaArriba = obtenerFila();
const filaAbajo = obtenerFila();

let filaCentro;
const probabilidad = Math.random(); // Número entre 0 y 1

// 60% de probabilidad de que los tres símbolos del centro sean iguales
if (probabilidad < 0.6) {
    const simboloGanador = simbolos[Math.floor(Math.random() * simbolos.length)];
    filaCentro = [simboloGanador, simboloGanador, simboloGanador]; // Hacer que las 3 sean iguales
} else {
    filaCentro = obtenerFila(); // Si no, generar aleatoriamente
}

// Verificar si el usuario ganó
const esGanador = filaCentro[0] === filaCentro[1] && filaCentro[1] === filaCentro[2];

let resultadoMensaje = "😢 Has perdido... Inténtalo de nuevo dentro de 8 horas.";
let premioTexto = "";

// Si gana, recibe aleatoriamente Coins o EXP entre 5 y 10
if (esGanador) {
    const premioCantidad = Math.floor(Math.random() * 6) + 5; // Número aleatorio entre 5 y 10
    const tipoPremio = Math.random() < 0.5 ? 'coins' : 'exp'; // 50% de probabilidad para cada tipo

    if (tipoPremio === 'coins') {
        await addkoin(sender, premioCantidad);
        premioTexto = `🎉 Recibiste ${premioCantidad} Coins 🪙.`;
    } else {
        await addXp(sender, premioCantidad);
        premioTexto = `📚 Recibiste ${premioCantidad} de EXP.`;
    }

    resultadoMensaje = "🎉 ¡Has ganado! 🎉";
}

// Construcción del mensaje de respuesta
const mensajeCasino = `
         *༻  𝙏𝙍𝘼𝙂𝘼𝙈𝙊𝙉𝙀𝘿𝘼𝙎 ༺*
            ┏━━━━┛🎰┗━━━━┓
             ||   【${filaArriba[0]}】【${filaArriba[1]}】【${filaArriba[2]}】   ||
           ◢◞───────────◟◣
        █ ||   【${filaCentro[0]}】【${filaCentro[1]}】【${filaCentro[2]}】   || █
           ◥◝───────────◜◤
             ||   【${filaAbajo[0]}】【${filaAbajo[1]}】【${filaAbajo[2]}】   ||
            ┗━━━━┓🎰┏━━━━┛
   🪙◆━━━━━━━▣✦▣━━━━━━━━◆🪙
Has gastado ${apuestas} Coin 🪙.
${resultadoMensaje}
${premioTexto}
`;

// Enviar el mensaje después de 3 segundos
setTimeout(() => {
    enviar(mensajeCasino);
}, 3000);

break;


case 'casino': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isReg) return enviar(respuesta.registro)
if (!q) return enviar(`Escribe el monto de tu apuesta después del comando.\n\n🎰 Ejemplo: ${prefixo}casino 100`)

const apuestaCasino = Number(q)

if (isNaN(apuestaCasino) || apuestaCasino < 10) return enviar('Apuesta mínima ₹10 Rupias')
if (apuestaCasino > 20000) return enviar('Apuesta máxima ₹20,000 Rupias')

const saldoCasino = MoneyOfSender(sender)
if (apuestaCasino > saldoCasino) return enviar(`No tienes saldo suficiente. Saldo: ₹${saldoCasino} Rupias`)

await delkoin(sender, apuestaCasino)

const simbolosCasino = ['🍒','🍋','🍊','🍉','🍇','🍓','🥝','🍍','🥥','💎','7️⃣']
const randCasino = () => simbolosCasino[Math.floor(Math.random() * simbolosCasino.length)]

const filaArribaC = [randCasino(), randCasino(), randCasino()]
const filaAbajoC = [randCasino(), randCasino(), randCasino()]

let filaCentroC
const probCasino = Math.random()

if (probCasino < 0.10) {
    const s = randCasino()
    filaCentroC = [s, s, s]
} else if (probCasino < 0.35) {
    const s = randCasino()
    filaCentroC = [s, s, randCasino()]
} else {
    filaCentroC = [randCasino(), randCasino(), randCasino()]
}

let textoCasino = ''
let gananciaCasino = 0
const [a, b, c] = filaCentroC

if (a === b && b === c) {
    gananciaCasino = apuestaCasino * 4
    await addkoin(sender, gananciaCasino)
    textoCasino = `🎉 *TRIPLE* — ganas ₹${gananciaCasino} Rupias`
} else if (a === b || b === c || a === c) {
    gananciaCasino = apuestaCasino * 2
    await addkoin(sender, gananciaCasino)
    textoCasino = `✨ *DOBLE* — ganas ₹${gananciaCasino} Rupias`
} else {
    textoCasino = `❌ Pierdes ₹${apuestaCasino} Rupias`
}

const saldoFinalCasino = MoneyOfSender(sender)

const mensajeCasino2 =
`╔═══〔 🎰 CASINO 🎰〕═══╗

     ┏━━━━🎰━━━━┓
     | ${filaArribaC.join("  ")} |
     | ${filaCentroC.join("  ")} |
     | ${filaAbajoC.join("  ")} |
     ┗━━━━🎰━━━━┛

${textoCasino}

💰 Saldo: ₹${saldoFinalCasino} Rupias
╚═══════════════════╝`

enviar('🎰 Girando...')
setTimeout(() => {
    enviar(mensajeCasino2)
}, 2000)

}
break

case 'dado': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isReg) return enviar(respuesta.registro)
if (!q || !q.includes('/')) return enviar(`Uso:\n${prefixo}dado numero/apuesta\nEj: ${prefixo}dado 4/50`)

let [eleccionDado, apuestaDado] = q.split('/')
eleccionDado = Number(eleccionDado)
apuestaDado = Number(apuestaDado)

if (eleccionDado < 1 || eleccionDado > 6) return enviar('Elige número del 1 al 6')
if (isNaN(apuestaDado) || apuestaDado < 1) return enviar('Apuesta inválida')
if (apuestaDado > 500) return enviar('Máximo ₹500 Rupias')

const saldoDado = MoneyOfSender(sender)
if (apuestaDado > saldoDado) return enviar('Saldo insuficiente')

const resultadoDado = Math.floor(Math.random() * 6) + 1
const carasDado = ['⚀','⚁','⚂','⚃','⚄','⚅']
let textoDado

if (resultadoDado === eleccionDado) {
    await addkoin(sender, apuestaDado)
    textoDado = `🎉 Ganaste ₹${apuestaDado} Rupias`
} else {
    await delkoin(sender, apuestaDado)
    textoDado = `❌ Perdiste ₹${apuestaDado} Rupias`
}

const saldoFinalDado = MoneyOfSender(sender)

enviar(
`❀ *DADO*

Resultado: ${resultadoDado} ${carasDado[resultadoDado - 1]}
Tu número: ${eleccionDado} ${carasDado[eleccionDado - 1]}

${textoDado}
💰 Saldo: ₹${saldoFinalDado} Rupias`
)

}
break

case 'flip':
case 'flipp': {
if (!isGroup) return enviar(respuesta.grupos)
if (!isReg) return enviar(respuesta.registro)
if (!q || !q.includes('/')) return enviar(`Uso:\n${prefixo}flip cara/100`)

let [ladoFlip, apuestaFlip] = q.split('/')
ladoFlip = ladoFlip.toLowerCase()
apuestaFlip = Number(apuestaFlip)

if (!['cara','cruz'].includes(ladoFlip)) return enviar('Solo cara o cruz')
if (isNaN(apuestaFlip) || apuestaFlip < 1) return enviar('Apuesta inválida')
if (apuestaFlip > 10000) return enviar('Máximo ₹10,000 Rupias')

const saldoFlip = MoneyOfSender(sender)
if (apuestaFlip > saldoFlip) return enviar('Saldo insuficiente')

const resultadoFlip = Math.random() < 0.5 ? 'cara' : 'cruz'
let textoFlip

if (resultadoFlip === ladoFlip) {
    await addkoin(sender, apuestaFlip)
    textoFlip = `🎉 Ganaste ₹${apuestaFlip} Rupias`
} else {
    await delkoin(sender, apuestaFlip)
    textoFlip = `❌ Perdiste ₹${apuestaFlip} Rupias`
}

const saldoFinalFlip = MoneyOfSender(sender)

enviar(
`❀ *MONEDA*

Resultado: ${resultadoFlip.toUpperCase()}
Elegiste: ${ladoFlip.toUpperCase()}

${textoFlip}
💰 Saldo: ₹${saldoFinalFlip} Rupias`
)

}
break




case"dayli": case "daily":
if(!isGroup) return
if(!isReg) return 
const dayli = checkDayli(sender)
if(dayli) {
const ahora = Date.now()
const time = timeDayli(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return Naufra.sendMessage(from,{text : `Espere ${runtime(resultado)} para su nueva recompensa`},{quoted : info})
} else {
const time = 24* 60* 60* 1000
await addDayli(sender,time)
const montoExperiencia = 5
const monto = 1
enviar(`
⏳🪙 𝐑𝐄𝐂𝐎𝐌𝐏𝐄𝐍𝐒𝐀 𝐃𝐈𝐀𝐑𝐈𝐀 🪙⏳

𝑮𝒂𝒏𝒂𝒔𝒕𝒆 ${monto} 𝑪𝒐𝒊𝒏𝒔 𝒚 ${montoExperiencia} 𝒅𝒆 𝑬𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒊𝒂.
`)
await addkoin(sender,monto)
await addXp(sender,montoExperiencia)
}
break

 

case 'reg': case 'registrarme': case 'registrame': case 'rg':
    if (isReg) return enviar(respuesta.yaregistro)
    const nombre = pushname
    await AddReg(sender, nombre)
    Naufra.sendMessage(from, {
        image: { url: JpgBot },
        caption: `★━━━━★━━━━★★━━━━★
         *༻  𝐑𝐄𝐆𝐈𝐒𝐓𝐑𝐎  ༺*
🎉𝑅𝑒𝑔𝑖𝑠𝑡𝑟𝑜 𝑐𝑜𝑚𝑝𝑙𝑒𝑡𝑎𝑑𝑜 *${nombre}* 🥳
🪙𝑹𝒆𝒄𝒊𝒃𝒊𝒔𝒕𝒆 *₹50 Rupias* 🪙 𝒄𝒐𝒎𝒐 𝑹𝒆𝒈𝒂𝒍𝒐 𝒅𝒆 𝑩𝒊𝒆𝒏𝒗𝒆𝒏𝒊𝒅𝒂.
◆━━━━━━━▣✦▣━━━━━━━━◆`
    }, { quoted: info })
    break


case 'levelup': {
const XpR = xpOfsender(sender)
const Rxxp = Rxp(sender)
if(XpR >= Rxxp + 1000) {
await addLevel(sender , 1)
sleep(100)
await addkoin(sender,10)
sleep(100)
await addXp(sender,100)
sleep(100)
await addRxp(sender,1000)
const Mup = ` 
        ★━━━ 𝐒𝐔𝐁𝐈𝐒𝐓𝐄 𝐃𝐄 𝐍𝐈𝐕𝐄𝐋 ━━━★
✪ @${sender.split('@')[0]}
🎉 ¡𝑭𝒆𝒍𝒊𝒄𝒊𝒅𝒂𝒅𝒆𝒔 𝑯𝒂𝒛 𝒅𝒆𝒔𝒃𝒍𝒐𝒒𝒖𝒆𝒂𝒅𝒐 𝒖𝒏 𝒏𝒖𝒆𝒗𝒐 𝒓𝒂𝒏𝒈𝒐! 💪
`
Naufra.sendMessage(from,{text : Mup , mentions : [sender]},{quoted : info})
} else {
enviar(`
❌ 𝑬𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒊𝒂 𝒊𝒏𝒔𝒖𝒇𝒊𝒄𝒊𝒆𝒏𝒕𝒆. ${pushname} 𝒅𝒆𝒃𝒆𝒓𝒂𝒔 𝒆𝒏𝒕𝒓𝒆𝒏𝒂𝒓 𝒎𝒂𝒔 𝒔𝒆𝒈𝒖𝒊𝒅𝒐. 
`)
}
}
break




case 'minar' : {
if(!isReg) return enviar(respuesta.registro)
if(!isGroup) return enviar(respuesta.grupos)
const isMin = checkMinar(sender)
if(isMin) {
const ahora = Date.now()
const time = timeMinar(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return enviar(`𝑪𝒉𝒂𝒎𝒃𝒆𝒂𝒏𝒅𝒐... ${runtime(resultado)} `)
} else {
const time = 24* 60* 60* 1000
await addMinar(sender,time)
const numbeR = [5, 6, 7, 8, 9, 10];
const randomIndex = Math.floor(Math.random() * numbeR.length);
const monto = numbeR[randomIndex];
enviar(`
               ★━━━ 𝐌𝐈𝐍𝐀𝐍𝐃𝐎... ━━━★
💰 Descubriste oro puro y obtuviste *₹${monto} Rupias* 
💬 ❝ 🌟 𝑮𝒓𝒂𝒄𝒊𝒂𝒔 𝒂𝒍 𝑮𝒓𝒆𝒎𝒊𝒐 𝒅𝒆 𝑴𝒊𝒏𝒆𝒓𝒐𝒔 ⛏ 𝒔𝒆 𝒈𝒂𝒓𝒂𝒏𝒕𝒊𝒛𝒂 𝑺𝒖𝒆𝒍𝒅𝒐 𝑴𝒊𝒏𝒊𝒎𝒐 𝒅𝒆 *₹5 Rupias* 🪙.❞

⏳ 𝑽𝒖𝒆𝒍𝒗𝒆 𝒆𝒏 24 𝒉𝒐𝒓𝒂𝒔.
`)
await addkoin(sender,monto)
}
}
break 


    case "ruleta": {
if (!q) return enviar(`Indique un monto para apostar, ejemplo .ruleta 4`);
if (!isReg) return enviar(respuesta.registro)
const montto = q
const monto = (montto * 1) / 1
if (isNaN(monto)) return enviar(`Indique un monto válido en coins`);
if (monto > MoneyOfSender(sender)) return enviar(`No tienes suficiente dinero`);
if (monto > 5) return enviar('La apuesta no debe ser mayor a 5 Rupias');
const isMinxxx = checkRuleta(sender)
if(isMinxxx) {
const ahora = Date.now()
const time = timeRuleta(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return enviar(`Espere... ${runtime(resultado)} `)
} else {
const time = 24* 60* 60* 1000
await addRuleta(sender,time)
const ppt = ["muere", "vive"]; // Posibilidades
const pptb = ppt[Math.floor(Math.random() * ppt.length)];  // Elección aleatoria del sistema
let vit;

// Modo Duelo Letal
if (pptb === "muere") {
    vit = `💭「𝙍𝙖𝙯𝙚𝙧, 𝙚𝙡 𝙎𝙞𝙣 𝙈𝙞𝙚𝙙𝙤 🐺 𝙖𝙥𝙪𝙣𝙩𝙖 𝙖 𝙡𝙖 𝙘𝙖𝙗𝙚𝙯𝙖 𝙙𝙚 ${pushname} 😨🔫」
💭「𝙍𝙖𝙯𝙚𝙧 🐺 𝙖𝙥𝙧𝙚𝙩𝙖 𝙚𝙡 𝙜𝙖𝙩𝙞𝙡𝙡𝙤... 💥 𝘽𝙊𝙊𝙈!」
💭「${pushname} 𝙝𝙖 𝙘𝙖í𝙙𝙤 𝙮 𝙥𝙚𝙧𝙙𝙞ó ${monto} Rupias 🪙」`;
    await delkoin(sender, monto);
    // El jugador pierde
} else if (pptb === "vive") {
    vit = `💭「𝙍𝙖𝙯𝙚𝙧, 𝙚𝙡 𝙎𝙞𝙣 𝙈𝙞𝙚𝙙𝙤 🐺 𝙖𝙥𝙪𝙣𝙩𝙖 𝙖 𝙡𝙖 𝙘𝙖𝙗𝙚𝙯𝙖 𝙙𝙚 ${pushname} 😨🔫」
💭「𝙍𝙖𝙯𝙚𝙧 🐺 𝙖𝙥𝙧𝙚𝙩𝙖 𝙚𝙡 𝙜𝙖𝙩𝙞𝙡𝙡𝙤... 💥 𝘽𝙊𝙊𝙈!」
💭「𝙀𝙨 𝙪𝙣𝙖 𝙗𝙧𝙤𝙢𝙖, ${pushname} 𝙨𝙤𝙗𝙧𝙚𝙫𝙞𝙫𝙚 𝙮 𝙜𝙖𝙣𝙖 ${monto} Rupias 🪙」`;
    await addkoin(sender, monto);
    // El jugador gana
}

const datatt = `
╭━━━╾⭑✦  ✦⭑╼━━━╮
         ⌬ 𝙍𝙐𝙇𝙀𝙏𝘼 𝙍𝙐𝙎𝘼 ⌬
${vit}
⌛ 𝙑𝙪𝙚𝙡𝙫𝙚 𝙚𝙣 24 𝙝𝙤𝙧𝙖𝙨...
╰━━━╾⭑✦ ⬤ ✦⭑╼━━━╯
`;


enviar(datatt);
}
}
        break




case "pescar": {
if (q) return enviar(`no ponga ninguna palabra solo /pescar`);
if (!isReg) return enviar(respuesta.registro)
const isMinxxx = checkPescar(sender)
if(isMinxxx) {
const ahora = Date.now()
const time = timePescar(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return enviar(`Espere... ${runtime(resultado)} `)
} else {
const time = 8 * 60 * 60 * 1000;
await addPescar(sender,time)
const ppt = ["delfin", "pulpo","pez","pez2","pez3","zapato"]; // Posibilidades
const pptb = ppt[Math.floor(Math.random() * ppt.length)];  // Elección aleatoria del sistema
let vit;

// Cazador Marino
if (pptb === "delfin") {
    vit = `💭「𝙃𝙖𝙨 𝙖𝙩𝙧𝙖𝙥𝙖𝙙𝙤 𝙪𝙣 🦈 𝙮 𝙖𝙡 𝙫𝙚𝙣𝙙𝙚𝙧𝙡𝙤 𝙖 𝙆𝙖𝙞 🐯 𝙜𝙖𝙣𝙖𝙨 20 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addXp(sender, 20);
    // El jugador gana
} else if (pptb === "pulpo") {
    vit = `💭「𝙃𝙖𝙨 𝙖𝙩𝙧𝙖𝙥𝙖𝙙𝙤 𝙪𝙣 🐙 𝙮 𝙖𝙡 𝙫𝙚𝙣𝙙𝙚𝙧𝙡𝙤 𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙞𝙗𝙚𝙨 8 𝙍𝙪𝙥𝙞𝙖𝙨 💎」`;
    await addkoin(sender, 8);
} else if (pptb === "pez") {
    vit = `💭「𝙃𝙖𝙨 𝙖𝙩𝙧𝙖𝙥𝙖𝙙𝙤 𝙪𝙣 🐠 𝙮 𝙖𝙡 𝙫𝙚𝙣𝙙𝙚𝙧𝙡𝙤 𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙞𝙗𝙚𝙨 4 𝙍𝙪𝙥𝙞𝙖𝙨 💎 𝙮 5 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addkoin(sender, 4);
    await addXp(sender, 5);
} else if (pptb === "pez2") {
    vit = `💭「𝙃𝙖𝙨 𝙖𝙩𝙧𝙖𝙥𝙖𝙙𝙤 𝙪𝙣 🐟 𝙮 𝙖𝙡 𝙫𝙚𝙣𝙙𝙚𝙧𝙡𝙤 𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙞𝙗𝙚𝙨 3 𝙍𝙪𝙥𝙞𝙖𝙨 💎 𝙮 3 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addkoin(sender, 3);
    await addXp(sender, 3);
} else if (pptb === "pez3") {
    vit = `💭「𝙃𝙖𝙨 𝙖𝙩𝙧𝙖𝙥𝙖𝙙𝙤 𝙪𝙣 🐡 𝙮 𝙖𝙡 𝙫𝙚𝙣𝙙𝙚𝙧𝙡𝙤 𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙞𝙗𝙚𝙨 1 𝙍𝙪𝙥𝙞𝙖 💎 𝙮 2 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addkoin(sender, 1);
    await addXp(sender, 2);
} else if (pptb === "zapato") {
    vit = `💭「𝙃𝙖𝙨 𝙖𝙩𝙧𝙖𝙥𝙖𝙙𝙤 𝙪𝙣 🥾 𝙮 𝙖𝙡 𝙩𝙧𝙖𝙩𝙖𝙧 𝙙𝙚 𝙫𝙚𝙣𝙙𝙚𝙧𝙡𝙤 𝙖 𝙆𝙖𝙞 🐯, 𝙚́𝙡 𝙨𝙚 𝙧𝙞𝙚 🤣 𝙙𝙚 𝙩𝙞 🥲」`;
}

const datatt = `
╔════ ⭑✦.   ✦⭑ ════╗
         ❖ 𝙋𝙀𝙎𝘾𝘼 𝙀𝙉 𝙀𝙇 𝙈𝘼𝙍 ❖
${vit}
⌛ 𝙑𝙪𝙚𝙡𝙫𝙚 𝙚𝙣 8 𝙝𝙤𝙧𝙖𝙨...
╚════ ⭑✦ ❖ ✦⭑ ════╝
`;


enviar(datatt);
}
}
        break







case 'listreg' : {
R_ = []
teks = '*REGISTRADOS* 😼\n'
for(let R of registro){
teks += `• @${R.id.split('@')[0]}\n`
R_.push(R.id)
}
teks += '• ' + registro.length
mentions(teks,R_,true)
}
break 




case 'regalar':
case 'tradecoin':
case 'tradecoins':
case 'enviarcoins':
case 'enviar': {
  if (!isGroup) return enviar("⚠️ Este comando solo funciona en grupos.");

  (async () => {
    try {
      const mencionado = obtenerMencionado(info); // destinatario
      const emisor = sender; // quien envía las monedas
      const monto = Number(args[1]);

      if (!mencionado) return enviar("⚠️ Debes mencionar a alguien para enviarle monedas.\nEj: .regalar @usuario 100");
      if (mencionado === emisor) return enviar("⚠️ No puedes enviarte monedas a ti mismo.");
      if (isNaN(monto) || monto <= 0) return enviar("⚠️ Ingresa una cantidad válida de monedas.\nEj: .regalar @usuario 100");

      const saldoEmisor = await MoneyOfM(emisor);
      if (saldoEmisor < monto) return enviar("❌ No tienes suficientes monedas para hacer esta transferencia.");

      // Realizar transferencia
      await delkoin(emisor, monto);
      await addkoin(mencionado, monto);
      await sleep(100);

      const nuevoSaldo = await MoneyOfM(emisor);
      enviar(`✅ Transferencia completada.\nUsted envió *₹${monto} Rupias.*`, {
        mentions: [emisor, mencionado]
      });
    } catch (e) {
      enviar('❌ Error: ' + e.message);
    }
  })();
}
break;









case 'rep' : case 'mirep' : case 'mireputacion':
if(!isReg) return enviar(respuesta.registro)
const myrep = repUser(sender)
const mitulamide30milimetros = `
╭━━━╾⭑✦REPUTACIÓN✦⭑╼━━━╮
𝑳𝒂 𝑹𝒆𝒑𝒖𝒕𝒂𝒄𝒊𝒐𝒏 𝒅𝒆 ${pushname} 𝒆𝒔 𝒅𝒆 ${myrep}.
`
if (myrep < 20) {
    await Naufra.sendMessage(from, {
        image: { url: "https://i.postimg.cc/NfJfvsBW/Untitled-05-12-2024-09-16-50-1.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else if (myrep >= 21 && myrep <= 40) {
    await Naufra.sendMessage(from, {
        image: { url: "https://i.postimg.cc/PxjdQNQ8/Untitled-05-12-2024-09-16-50-2.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else if (myrep >= 41 && myrep <= 60) {
    await Naufra.sendMessage(from, {
        image: { url: "https://i.postimg.cc/HL5pMbXg/Untitled-05-12-2024-09-16-50-3.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else if (myrep >= 61 && myrep <= 80) {
    await Naufra.sendMessage(from, {
        image: { url: "https://i.postimg.cc/brWX3NWB/IMG-20241223-WA0014.jpg" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else {
    await Naufra.sendMessage(from, {
        image: { url: "https://i.postimg.cc/Cx9hdcZ7/Untitled-05-12-2024-09-16-50-5.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
}

break 

case 'rank' : case 'rankrep' : 
if(!isGroup) return 
if(!isGroupAdmins) return enviar(respuesta.admin)
let teks2 = `
▭▬ ۞ ▬▛ ༼⁠ᘛ 𝑳𝒖𝒏𝒂-𝑩𝒐𝒕 ᘚ༽ ▜▬ ۞ ▬▭
*༻❦ 𝐑𝐀𝐍𝐊𝐈𝐍𝐆 𝐃𝐄 𝐑𝐄𝐏𝐔𝐓𝐀𝐂𝐈𝐎𝐍 ❦༺\n`;
registro.sort((a, b) => b.rep - a.rep) // Ordena de mayor a menor
       .slice(0, 10) // Toma solo los 10 primeros
       .forEach((usuario, indice) => {
           teks2 += `• 🚩Numero ${indice + 1}: *${usuario.nombre}* | *${usuario.rep}* de Reputación\n`;
       });
enviar(teks2)
break 

case 'rankcoins': {
  if (!isGroup) return;
  if(!isGroupAdmins) return enviar(respuesta.admin)
  const pathi = './settings/Grupo/Json/registros.json';

  // Leer los datos actualizados en el momento
  const registro = JSON.parse(fs.readFileSync(pathi, 'utf8'));

  let rankingMensaje = `*🏆 RANKING DE MILLONARIOS*\n\nTOP.  USUARIO.   RUPIAS\n\n`;

  // Convertir a array si registro es un objeto
  const rankingArray = Array.isArray(registro)
    ? registro
    : Object.entries(registro).map(([jid, data]) => ({
        nombre: data.nombre || jid.split('@')[0],
        dinero: data.dinero || 0,
      }));

  rankingArray
    .sort((a, b) => b.dinero - a.dinero)
    .slice(0, 10)
    .forEach((usuario, index) => {
      rankingMensaje += `• ${index + 1}. *${usuario.nombre}* ➫ _${usuario.dinero}_ Rupias\n`;
    });

  enviar(rankingMensaje);
}
break;




case 'ranknivel':{
if(!isGroup) return 
if(!isGroupAdmins) return enviar(respuesta.admin)
let teks = `
*RANKING DE NIVEL* :
TOP.   USUARIO.   NIVEL\n`
registro.sort((a,b) => b.nivel - a.nivel).forEach((usuario,index) => {
teks +=`• ${index + 1 }.     *${usuario.nombre}*  ➫  _*${usuario.nivel}*_\n`
});
enviar(teks)
}
break 

case "tienda":

if (!q) return enviar(`
✦━───༺༻───━✦
🎀❖ 𝓣𝓘𝓔𝓝𝓓𝓐 ❖🎀

🐾💬 "𝓑𝓲𝓮𝓷𝓿𝓮𝓷𝓲𝓭𝓸 𝓪 𝓵𝓪 𝓽𝓲𝓮𝓷𝓭𝓪 🌙"
━━━━━━━━━━━━━━━
🍀 𝘼𝙧𝙩𝙞𝙘𝙪𝙡𝙤 1️⃣:
👉 *.tienda 1* 👈
🏷️ 50 𝓒𝓸𝓲𝓷𝓼 🪙 🔁 200 𝓔𝓧𝓟 📚

🌟 𝘼𝙧𝙩𝙞𝙘𝙪𝙡𝙤 2️⃣:
👉 *.tienda 2* 5 Los dragones 👈
🏷️ 50 𝓒𝓸𝓲𝓷𝓼 🪙 🔁 𝓒𝓪𝓶𝓫𝓲𝓪 𝓷𝓸𝓶𝓫𝓻𝓮 𝓭𝓮 𝓻𝓪𝓷𝓰𝓸𝓼
( .𝓽𝓲𝓮𝓷𝓭𝓪 2 + 𝓷𝓲𝓿𝓮𝓵 𝓭𝓮 𝓻𝓪𝓷𝓰𝓸 + 𝓷𝓸𝓶𝓫𝓻𝓮𝓝𝓾𝓮𝓿𝓸 )

💎 𝘼𝙧𝙩𝙞𝙘𝙪𝙡𝙤 3️⃣:
👉 *.emojimix 😇+😈* 👈
🏷️ 1 𝓒𝓸𝓲𝓷 🪙 🔁 𝓒𝓸𝓶𝓫𝓲𝓷𝓪 🌀 𝓮𝓶𝓸𝓳𝓲𝓼.

🎨 𝘼𝙧𝙩𝙞𝙘𝙪𝙡𝙤 4️⃣:
👉 *.sticker* 👈
🏷️ 1 𝓒𝓸𝓲𝓷 🪙 🔁 𝓒𝓻𝓮𝓪 𝓼𝓽𝓲𝓬𝓴𝓮𝓻𝓼 𝓬𝓸𝓷 𝓯𝓸𝓽𝓸𝓼 𝓸 𝓖𝓘𝓕𝓼.

✦━───༺༻───━✦
`);


if (q.startsWith("1")) {
    if (coins < 50) return enviar("❌ No tienes suficientes Reales para hacer esta compra. Necesitas al menos 50 Rupias.");
    await delkoin(sender, 50);
    await addXp(sender, 200);

    return enviar(`🐱💬 Gracias ${pushname}, cambiaste 50 Rupias por 200 EXP.`);
}

if (q.startsWith("2")) {
    const args = q.split(" ");
    const nivel = parseInt(args[1]);
    const nuevoNombre = args.slice(2).join(" ");

    if (isNaN(nivel) || !nuevoNombre) {
        return enviar("❌ Usa el comando correctamente: .tienda 2 <nivel> <nuevo nombre>\nEjemplo: .tienda 2 8 Los Poderosos");
    }

    if (coins < 50) {
        return enviar("❌ No tienes suficientes Coins para cambiar el nombre del rango. Necesitas 50 Coins.");
    }

    const path = './settings/rangos.json';
    let rangosData;

    try {
        rangosData = JSON.parse(fs.readFileSync(path));
    } catch (e) {
        return enviar("⚠️ Error al leer los rangos. Asegúrate de que el archivo exista y esté bien formado.");
    }

    rangosData[nivel] = nuevoNombre;

    try {
        fs.writeFileSync(path, JSON.stringify(rangosData, null, 2));
        await delkoin(sender, 50);

        return enviar(`✅ ¡Perfecto, ${pushname}!\nHas cambiado el rango del nivel *${nivel}* a:\n✨ *${nuevoNombre}* ✨\nY se descontaron 50 Rupias 🪙`);
    } catch (e) {
        return enviar("⚠️ No se pudo guardar el nuevo nombre. Intenta de nuevo.");
    }
}

break;

//DESCARGAS


//nesecitas api


// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: DESCARGAS (YouTube, TikTok, Instagram, Facebook, X/Twitter, MediaFire)
// ══════════════════════════════════════════════════════════
case 'playvideo':
case 'ytmp4': {
if(!isReg) return enviar(respuesta.registro)
  if (!q)
    return enviar('❌ Escribe un nombre o link de YouTube');
  try {



    // Endpoint info del video
    const apiURL =
      `${APINAUFRA}/ytinfo?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

    const apiData = await fetchJson(apiURL);

    // SI YTINFO FUNCIONA
    if (apiData && apiData.Estado === "online") {

      const data = apiData.Resultado;

      await Naufra.sendMessage(from, {
        image: { url: data.Miniatura },
        caption: `「✪」 *${data.Titulo}*\n\n*ⴵ Duración:* ${data.Duracion}\n*✐ Canal:* ${data.Canal.Nombre}\n*👁 Vistas:* ${data.Visualizaciones}\n*🜸 Link:* ${data.EnlaceYoutube}`
      }, { quoted: info });

      await Naufra.sendMessage(from, {
        video: { url: `${data.EnlaceDescarga}&apikey=${NAUFRA_KEY}` }, // 🔑 Agregar key también aquí
        mimetype: 'video/mp4',
        caption: data.Titulo
      }, { quoted: info });

      return;
    }

    // SI YTINFO FALLA → DESCARGA IGUAL
    const videoURL =
      `${APINAUFRA}/ytmp4?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

    await Naufra.sendMessage(from, {
      video: { url: videoURL },
      mimetype: 'video/mp4',
      caption: q
    }, { quoted: info });

  } catch (e) {

    console.log("ERROR PLAYVIDEO:", e);

    enviar('❌ Error descargando video');

  }

}
break;

case 'playdoc': {
if(!isReg) return enviar(respuesta.registro)
if (!q)
return enviar('❌ Escribe un nombre o link de YouTube');



try {

const apiURL =
`${APINAUFRA}/ytinfo?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

const apiData = await fetchJson(apiURL);

// SI YTINFO FUNCIONA
if (apiData && apiData.Estado === "online") {

const data = apiData.Resultado;

await Naufra.sendMessage(from, {
image: { url: data.Miniatura },
caption: `「✪」 *${data.Titulo}*

*ⴵ Duración:* ${data.Duracion}
*✐ Canal:* ${data.Canal.Nombre}
*👁 Vistas:* ${data.Visualizaciones}
*🜸 Link:* ${data.EnlaceYoutube}
`
}, { quoted: info });


await Naufra.sendMessage(from, {
document: { url: `${data.EnlaceDescarga}&apikey=${NAUFRA_KEY}` },
mimetype: 'video/mp4',
fileName: `${data.Titulo}.mp4`
}, { quoted: info });

return;
}


// SI YTINFO FALLA → DESCARGA IGUAL
const videoURL =
`${APINAUFRA}/ytmp4?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

await Naufra.sendMessage(from, {
document: { url: videoURL },
mimetype: 'video/mp4',
fileName: `video.mp4`
}, { quoted: info });

} catch (e) {

console.log("ERROR MP4DOC:", e);

enviar('❌ Error enviando documento');

}

}
break;

case 'play2': {
if(!isReg) return enviar(respuesta.registro)
if (!q) return enviar('❌ Escribe un nombre o link de YouTube')

try {

let query = encodeURIComponent(q.trim())

// INFO
let apiURL = `${APINAUFRA}/ytinfo?apikey=${NAUFRA_KEY}&url=${query}`
let apiData = await fetchJson(apiURL)

if (apiData && apiData.Estado === "online" && apiData.Resultado) {

let data = apiData.Resultado

await Naufra.sendMessage(from, {
image: { url: data.Miniatura },
caption: `「✪」 *${data.Titulo}*

ⴵ Duración: ${data.Duracion}
✐ Canal: ${data.Canal.Nombre}
👁 Vistas: ${data.Visualizaciones}

📥 Descargando audio (modo iPhone)... Esto será un poco más lento que el /play, así que usa esto solo si tienes iPhone`
}, { quoted: info })

// AUDIO COMPATIBLE CON IPHONE
await Naufra.sendMessage(from, {
audio: {
url: `${APINAUFRA}/ytmp3file?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(data.EnlaceYoutube)}`
},
mimetype: 'audio/mpeg',
ptt: false
}, { quoted: info })

return
}

// FALLBACK
await Naufra.sendMessage(from, {
audio: {
url: `${APINAUFRA}/ytmp3file?apikey=${NAUFRA_KEY}&url=${query}`
},
mimetype: 'audio/mpeg',
ptt: false
}, { quoted: info })

} catch (e) {

console.log("ERROR PLAY2:", e)
enviar('❌ Error descargando audio')

}

}
break


case 'play': {
if(!isReg) return enviar(respuesta.registro)
if (!q) return enviar('❌ Escribe un nombre o link de YouTube')

try {

let query = encodeURIComponent(q.trim())

// INFO DEL VIDEO
let apiURL = `${APINAUFRA}/ytinfo?apikey=${NAUFRA_KEY}&url=${query}`

let apiData = await fetchJson(apiURL)

// SI LA API RESPONDE BIEN
if (apiData && apiData.Estado === "online" && apiData.Resultado) {

let data = apiData.Resultado

await Naufra.sendMessage(from, {
image: { url: data.Miniatura },
caption: `「✪」 *${data.Titulo}*

*ⴵ Duración:* ${data.Duracion}
*✐ Canal:* ${data.Canal.Nombre}
*👁 Vistas:* ${data.Visualizaciones}
*🜸 Link:* ${data.EnlaceYoutube}

*📥 Descargando audio...*`
}, { quoted: info })

// AUDIO
await Naufra.sendMessage(from, {
audio: {
url: `${APINAUFRA}/ytmp3?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(data.EnlaceYoutube)}`
},
mimetype: 'audio/mpeg',
ptt: false
}, { quoted: info })

return

}


// SI FALLA YTINFO → DESCARGA DIRECTO
let audioURL = `${APINAUFRA}/ytmp3?apikey=${NAUFRA_KEY}&url=${query}`

await Naufra.sendMessage(from, {
audio: { url: audioURL },
mimetype: 'audio/mpeg',
ptt: false
}, { quoted: info })


} catch (e) {

console.log("ERROR PLAY:", e)

enviar('❌ Error descargando música')

}

}
break





case 'fb':
case 'facebook': {
if(!isReg) return enviar(respuesta.registro)
    if (!q)
        return enviar('❌ Escribe un link de Facebook');

    

    try {

      
        // URL de descarga directa (no JSON)
        const videoURL = `${APINAUFRA}/fbvideo?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

        // Enviar video directamente al bot
        await Naufra.sendMessage(from, {
            video: { url: videoURL },
            mimetype: 'video/mp4',
            caption: `*🎬 Video de Facebook*\n${q}`
        }, { quoted: info });

    } catch (e) {
        console.log("ERROR FBVIDEO:", e);
        enviar('❌ Error descargando video de Facebook');
    }

}
break;


case 'tiktok': {
if(!isReg) return enviar(respuesta.registro)
    if (!q)
        return enviar('❌ Escribe un link de TikTok');

    try {

        // API key del usuario (puedes sacarla de tu DB si quieres dinámico)
        
        // Endpoint directo de descarga TikTok
        const videoURL = `${APINAUFRA}/tiktok?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

        // Opcional: miniatura y título con un endpoint /ttinfo
        // Por simplicidad aquí solo enviamos el video directamente
        await Naufra.sendMessage(from, {
            video: { url: videoURL },
            mimetype: 'video/mp4',
            caption: `*🎬 Video de TikTok*\n${q}`
        }, { quoted: info });

    } catch (e) {
        console.log("ERROR TIKTOK:", e);
        enviar('❌ Error descargando video de TikTok');
    }

}
break;

case 'x':
case 'twitter': {
if(!isReg) return enviar(respuesta.registro)

    if (!q)
        return enviar('❌ Escribe un link de X (Twitter)');

    try {

        // Endpoint de descarga de X
        const videoURL = `${APINAUFRA}/twitter?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

        // Enviar video directamente
        await Naufra.sendMessage(from, {
            video: { url: videoURL },
            mimetype: 'video/mp4',
            caption: `*🐦 Video de X (Twitter)*\n${q}`
        }, { quoted: info });

    } catch (e) {
        console.log("ERROR TWITTER:", e);
        enviar('❌ Error descargando video de X (Twitter)');
    }

}
break;

case 'mediafire': {
if(!isReg) return enviar(respuesta.registro)
    if (!q) return enviar('❌ Envia un link de MediaFire');

    enviar("📥 Descargando archivo...");

    try {

        const axios = require("axios");

        const apiURL = `${APINAUFRA}/mediafire-dl?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q)}&t=${Date.now()}`;

        const response = await axios.get(apiURL, {
            responseType: 'arraybuffer'
        });

        // Obtener nombre desde header
        let fileName = "archivo";

        const disposition = response.headers['content-disposition'];

        if (disposition && disposition.includes("filename=")) {
            fileName = disposition
                .split("filename=")[1]
                .replace(/"/g, "")
                .trim();
        }

        const mimeType = response.headers['content-type'] || 'application/octet-stream';

        await Naufra.sendMessage(from, {
            document: Buffer.from(response.data),
            mimetype: mimeType,
            fileName: fileName
        }, { quoted: info });

    } catch (e) {
        console.log(e);
        enviar('❌ Error descargando archivo');
    }

}
break;

case 'instagram': {
if(!isReg) return enviar(respuesta.registro)
    if (!q)
        return enviar('❌ Escribe un link de Instagram');

    try {
        // Endpoint directo de descarga Instagram
        const videoURL = `${APINAUFRA}/instagram?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(q.trim())}`;

        // Enviar video directamente al bot
        await Naufra.sendMessage(from, {
            video: { url: videoURL },
            mimetype: 'video/mp4',
            caption: `*🎬 Video de Instagram*\n${q}`
        }, { quoted: info });

    } catch (e) {
        console.log("ERROR INSTAGRAM:", e);
        enviar('❌ Error descargando video de Instagram');
    }

}
break;


//nesecitas api

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: BUSQUEDA E INTELIGENCIA ARTIFICIAL (horoscopo, wikipedia, google, simi)
// ══════════════════════════════════════════════════════════
case 'pinterest':
case 'pin': {
if(!isReg) return enviar(respuesta.registro)
  // 📌 V8: 5 imágenes en un solo álbum
  try { await require('./fuction/api/album.js').pinterest({ naufra: Naufra, from, info, q, reply: enviar, reagir: ctxApi().reagir, APINAUFRA, NAUFRA_KEY }) }
  catch (e) { console.log("ERROR PINTEREST:", e); enviar('❌ Error buscando las imágenes') }
}
break;

case 'horoscopo':
case 'horóscopo': {

  if (!q) return enviar('❌ Escribe tu signo zodiacal.\nEjemplo: .horoscopo aries');

  const signo = q.toLowerCase().trim();

  enviar("🔮 Consultando tu horóscopo del día...");

  try {
    

    const apiURL = `${APINAUFRA}/horoscopo?apikey=${NAUFRA_KEY}&signo=${encodeURIComponent(signo)}&t=${Date.now()}`;

    const data = await fetchJson(apiURL);

    const mensaje = 
`🔮 *Horóscopo de ${data.signo.toUpperCase()}*
📅 ${data.fecha}

${data.descripcion}

✨ ¡Que tengas un excelente día!`;

    await Naufra.sendMessage(from, { text: mensaje }, { quoted: info });

  } catch (e) {
    console.log("ERROR HOROSCOPO:", e);
    enviar('❌ No pude obtener el horóscopo. Verifica el signo.');
  }

}
break;
  
  
case 'wikipedia':
case 'wiki': {
if(!isReg) return enviar(respuesta.registro)
  if (!q) return enviar('❌ Escribe qué quieres buscar');

  
  try {
    
    // En la misma VPS
    const apiURL = `${APINAUFRA}/wikipedia?apikey=${NAUFRA_KEY}&q=${encodeURIComponent(q)}&t=${Date.now()}`;

    const data = await fetchJson(apiURL);

    const mensaje = `📚 *${data.titulo}*\n${data.descripcion}\n🔗 ${data.enlace}`;
await Naufra.sendMessage(from, { text: mensaje }, { quoted: info });

  } catch (e) {
    console.log("ERROR WIKI:", e);
    enviar('❌ Error buscando en Wikipedia');
  }

}
break;


case 'google':
case 'g': {
if(!isReg) return enviar(respuesta.registro)
  if (!q) return enviar('❌ Escribe qué quieres buscar en Google');

  
  try {
    
    const apiURL = `${APINAUFRA}/google?apikey=${NAUFRA_KEY}&q=${encodeURIComponent(q)}&t=${Date.now()}`;

    const data = await fetchJson(apiURL);

    const mensaje = `🌐 *${data.titulo}*\n${data.descripcion}\n🔗 ${data.enlace}`;

    await Naufra.sendMessage(from, {
      text: mensaje
    }, { quoted: info });

  } catch (e) {
    console.log("ERROR GOOGLE:", e);
    enviar('❌ Error buscando en Google');
  }
}
break;

case 'simi': {
if(!isReg) return enviar(respuesta.registro)
try {

  if (!q) return enviar('💬 Usa: /simi texto');


  

  const personalidad = encodeURIComponent(
    "Responde en español como un bot sarcástico, con respuestas largas, un poco agresivo con malas palabras, sexualizado y divertido. Sé corto y con carácter. Usando muchas palabras sexuales y algo agresivas."
  );

  const texto = encodeURIComponent(q);

  const apiURL = `${APINAUFRA}/chat?apikey=${NAUFRA_KEY}&prompt=${personalidad}%20Pregunta:%20${texto}&t=${Date.now()}`;

  const data = await fetchJson(apiURL);

  if (!data || !data.respuesta) {
    return enviar('❌ Simi no respondió.');
  }

  const msg = `
'💬 ${data.respuesta}
`.trim();

  enviar(msg);

} catch (e) {
  console.log(e);
  enviar('❌ Error con Simi.');
}
}
break;

// 📦 COMANDO NUEVO: explica con IA qué hace cualquier otro comando del bot,
// leyendo directamente el código de este mismo archivo (igual que pediste con "welcome").
case 'infocomando':
case 'infocmd': {

if (!q) return enviar(`Escribe el nombre del comando que quieres que te explique.\n\nEjemplo: ${prefixo}infocomando welcome`)

try {
    const codigoFuente = fs.readFileSync(__filename, 'utf8')
    const nombreBuscado = q.trim().toLowerCase().replace(prefixo, '')

    // Busca el bloque "case 'nombre':" (o con comillas dobles) en el switch de comandos
    const patronCase = new RegExp(`case\\s+["']${nombreBuscado}["']\\s*:`, 'i')
    const inicio = codigoFuente.search(patronCase)

    if (inicio === -1) {
        return enviar(`❌ No encontré ningún comando llamado *${nombreBuscado}* en el código del bot.`)
    }

    // Recorta desde el "case" encontrado hasta el próximo "break" (donde suele terminar el comando)
    const finBreak = codigoFuente.indexOf('break', inicio)
    let fragmento = finBreak !== -1
        ? codigoFuente.slice(inicio, finBreak + 5)
        : codigoFuente.slice(inicio, inicio + 1500)

    // Límite de seguridad para no mandar textos gigantes a la IA
    if (fragmento.length > 3500) fragmento = fragmento.slice(0, 3500)

    enviar('🤖 Analizando el comando, un momento...')

    const promptIA = encodeURIComponent(
        `Eres un asistente que explica en español y en lenguaje simple (sin tecnicismos de programación) qué hace un comando de un bot de WhatsApp, a partir de su código fuente. Responde breve (máximo 6 líneas), enfocándote en QUÉ HACE el comando para quien lo usa, no en explicar el código línea por línea. Este es el código del comando "${nombreBuscado}":\n\n${fragmento}`
    )

    const apiURL = `${APINAUFRA}/chat?apikey=${NAUFRA_KEY}&prompt=${promptIA}&t=${Date.now()}`
    const dataIA = await fetchJson(apiURL)

    if (!dataIA || !dataIA.respuesta) {
        return enviar('❌ No pude analizar el comando en este momento.')
    }

    enviar(`🔎 *¿Qué hace "${prefixo}${nombreBuscado}"?*\n\n${dataIA.respuesta}`)

} catch (e) {
    console.log('Error en infocomando:', e)
    enviar('❌ Ocurrió un error analizando el comando.')
}

}
break;





// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: NUEVOS EN LA V6 — API OFICIAL api.naufrabot.com
// (todos necesitan tu NAUFRA_KEY en settings/settings.json)
// ══════════════════════════════════════════════════════════

// 🖼️ Mejora una imagen a HD
case 'hd':
case 'fullhd':
case 'remini':
case 'mejorar': {
if(!isReg) return enviar(respuesta.registro)
const bufHd = await obtenerImagenDelMensaje()
if (!bufHd) return enviar(`📌 Envía o responde a una imagen con *${prefixo}${comando}* para mejorarla a HD`)
try {
  enviar('✪ 🔄 Mejorando la calidad de la imagen...')
  const imgUrl = await subirImagen(bufHd)
  const resultado = await getBuffer(`${APINAUFRA}/api/hd?apikey=${NAUFRA_KEY}&url=${encodeURIComponent(imgUrl)}`)
  if (!resultado) throw new Error('La API no devolvió imagen')
  await Naufra.sendMessage(from, { image: resultado, caption: '✪ ✅ Imagen mejorada en HD' }, { quoted: info })
  await addXp(sender, 3)
} catch (e) {
  console.log('❌ Error en HD:', e)
  enviar('✪ ⚠️ Error al mejorar la imagen.')
}
}
break

// ✂️ Quita el fondo de una imagen
case 'removebg':
case 'quitarfondo':
case 'sinfondo': {
if(!isReg) return enviar(respuesta.registro)
const bufBg = await obtenerImagenDelMensaje()
if (!bufBg) return enviar(`🖼️ Envía o responde a una imagen con *${prefixo}${comando}* para quitarle el fondo.`)
try {
  enviar('✂️ Quitando el fondo, dame unos segundos...')
  const imgUrl = await subirImagen(bufBg)
  const resultado = await getBuffer(`${APINAUFRA}/api/removebg?url=${encodeURIComponent(imgUrl)}&apikey=${NAUFRA_KEY}`)
  if (!resultado) throw new Error('La API no devolvió imagen')
  await Naufra.sendMessage(from, { image: resultado, caption: '✂️ *Fondo eliminado*' }, { quoted: info })
  await addXp(sender, 3)
} catch (e) {
  console.log('❌ Error en removebg:', e)
  enviar('❌ Error quitando el fondo de la imagen, intenta de nuevo.')
}
}
break

// 🎨 Genera imágenes con IA
case 'imagine':
case 'imaginar':
case 'dalle':
case 'crearimagen': {
if(!isReg) return enviar(respuesta.registro)
if (!q) return enviar(`🎨 Escribe qué imagen quieres que la IA genere.\n\n> *Ejemplo:* ${prefixo}imagine un gato astronauta en la luna`)
try {
  enviar('🎨 Generando tu imagen, dame unos segundos...')
  const resultado = await getBuffer(`${APINAUFRA}/api/imagine?prompt=${encodeURIComponent(q.trim())}&apikey=${NAUFRA_KEY}`)
  if (!resultado) throw new Error('La API no devolvió imagen')
  await Naufra.sendMessage(from, { image: resultado, caption: `🎨 *${q.trim()}*` }, { quoted: info })
  await addXp(sender, 3)
} catch (e) {
  console.log('❌ Error en imagine:', e)
  enviar('❌ Error generando la imagen, intenta de nuevo.')
}
}
break

// 🔎 Busca stickers por nombre
case 'buscarsticker':
case 'stickersearch':
case 'ssearch': {
if(!isReg) return enviar(respuesta.registro)
if (!q) return enviar(`🔎 Escribe qué sticker quieres buscar.\n\n> *Ejemplo:* ${prefixo}buscarsticker gato bailando`)
try {
  const dataSt = await fetchJson(`${APINAUFRA}/api/stickersearch?q=${encodeURIComponent(q.trim())}&limit=2&apikey=${NAUFRA_KEY}`)
  if (!dataSt?.status || !dataSt.resultados?.length) return enviar(`❌ No encontré stickers para *"${q.trim()}"*`)
  for (const opcion of dataSt.resultados.slice(0, 2)) { // máximo 2 para no hacer spam
    if (!opcion.sticker) continue
    await Naufra.sendMessage(from, { sticker: { url: opcion.sticker } }, { quoted: info })
  }
  await addXp(sender, 1)
} catch (e) {
  console.log('❌ Error en buscarsticker:', e)
  enviar('❌ Error buscando stickers, intenta de nuevo.')
}
}
break

// 🦙 Otra IA: Llama
case 'llama':
case 'meta': {
if (!q) return enviar(`❌ Escribe una pregunta\n\n> *Ejemplo:* ${prefixo}llama ¿qué es un agujero negro?`)
try {
  const dataLl = await fetchJson(`${APINAUFRA}/llama?apikey=${NAUFRA_KEY}&prompt=${encodeURIComponent(q)}&t=${Date.now()}`)
  if (!dataLl?.respuesta) return enviar('❌ Llama no respondió, intenta de nuevo.')
  await Naufra.sendMessage(from, { text: `🦙 *Llama IA*\n\n${dataLl.respuesta}` }, { quoted: info })
} catch (e) {
  console.log('❌ Error en llama:', e)
  enviar('❌ Error usando Llama')
}
}
break

// 🌦️ Clima de cualquier ciudad
case 'clima':
case 'tiempo': {
if (!q) return enviar(`🌦️ Uso: ${prefixo}${comando} lugar\n\n> *Ejemplo:* ${prefixo}clima Lima`)
try {
  const res = await axios.get(`${APINAUFRA}/api/clima?apikey=${NAUFRA_KEY}&lugar=${encodeURIComponent(q)}`)
  const d = res.data
  if (!d?.status) return enviar('❌ Lugar no encontrado')
  enviar(`╭━〔 🌦 CLIMA 〕━⬣
🌍 Lugar: ${d.ubicacion?.nombre}, ${d.ubicacion?.pais}

🌡 Temperatura: ${d.clima?.temperatura}°C
🤒 Sensación: ${d.clima?.sensacion}°C
💧 Humedad: ${d.clima?.humedad}%

🌬 Viento: ${d.clima?.viento} km/h
🧭 Dirección: ${d.clima?.direccion_viento}°

🌧 Lluvia: ${d.clima?.lluvia} mm
☀ Índice UV: ${d.sol?.uv ?? 'N/D'}
🌧 Prob. lluvia: ${d.sol?.prob_lluvia ?? 'N/D'}%
╰━━━━━━━━━━━━⬣`)
} catch (e) {
  console.log('❌ Error en clima:', e.message)
  enviar('❌ No pude consultar el clima, intenta de nuevo.')
}
}
break

// 🌊 Estado del mar y mareas
case 'mareas':
case 'marea': {
if (!q) return enviar(`🌊 Uso: ${prefixo}${comando} lugar\n\n> *Ejemplo:* ${prefixo}mareas Máncora`)
try {
  const res = await axios.get(`${APINAUFRA}/api/mareas?apikey=${NAUFRA_KEY}&lugar=${encodeURIComponent(q)}`)
  const d = res.data
  if (!d?.status) return enviar('❌ Lugar no encontrado')
  const ola = parseFloat(d.mar?.altura_ola) || 0
  let consejo = '⚠️ No hay datos del mar'
  if (ola > 0) consejo = ola <= 0.8 ? '🏊 Mar tranquilo, buen momento para nadar'
    : ola <= 1.5 ? '🌊 Oleaje moderado, nadar con precaución' : '⛔ Oleaje fuerte, no recomendado nadar'
  enviar(`╭━〔 🌊 ESTADO DE MAREAS 〕━⬣
🌍 Lugar: ${d.ubicacion?.nombre}, ${d.ubicacion?.pais}

🌊 Altura ola: ${d.mar?.altura_ola ?? 'N/D'} m
🌡 Temp. mar: ${d.mar?.temperatura_mar ?? 'N/D'}°C

🌙 Pleamar: ${d.mareas?.pleamar ?? 'N/D'}
🪨 Bajamar: ${d.mareas?.bajamar ?? 'N/D'}

${consejo}
╰━━━━━━━━━━━━⬣`)
} catch (e) {
  console.log('❌ Error en mareas:', e.message)
  enviar('❌ No pude consultar las mareas, intenta de nuevo.')
}
}
break

// 🎮 Perfil de Free Fire por UID
case 'perfilff':
case 'ffinfo':
case 'ff': {
const uid = args.find(a => /^\d{6,15}$/.test(a))
if (!uid) return enviar(`🎮 Uso: *${prefixo}${comando} UID*\n\n> *Ejemplo:* ${prefixo}${comando} 7725371391`)
try {
  enviar(`🔎 Buscando el perfil *${uid}*...`)
  const { data: d } = await axios.get(`${APINAUFRA}/api/freefire`, { params: { id: uid, apikey: NAUFRA_KEY }, timeout: 70000 })
  if (!d?.status || !d.perfil) return enviar('❌ No pude obtener ese perfil. Revisa el UID o inténtalo en unos minutos.')
  const pf = d.perfil, c = d.clan, rg = d.rangos || {}, eq = d.equipamiento || {}, st = d.estadisticas || {}
  const fmt = n => n == null ? '—' : Number(n).toLocaleString('es-PE')
  const rangoTxt = (r, pts, unidad) => r ? `*${r.nombre}* (${fmt(r.puntos)} ${unidad})` : (pts ? `*${fmt(pts)} ${unidad}*` : null)
  const br = rangoTxt(rg.br, rg.br_puntos, 'pts'), cs = rangoTxt(rg.cs, rg.cs_puntos, 'marcas')
  const NOMBRES = { solo: 'Solo', duo: 'Dúo', escuadra: 'Escuadra', clashSquad: 'Clash Squad' }
  const modos = Object.keys(NOMBRES).filter(k => st[k]).map(k =>
    `• *${NOMBRES[k]}:* ${fmt(st[k].partidas)} partidas · ${fmt(st[k].victorias)} victorias · ${fmt(st[k].kills)} kills${st[k].kd != null ? ` · KD ${st[k].kd}` : ''}`)
  enviar(`🎮 *PERFIL FREE FIRE*

👤 Nick: *${pf.nickname || 'Sin nombre'}*
🆔 UID: *${uid}*
🎖️ Nivel: *${pf.nivel ?? '—'}*
❤️ Likes: *${fmt(pf.likes)}*
🌎 Región: *${pf.region ?? '—'}*
🛡️ Clan: *${c?.nombre || 'Sin clan'}*${c?.nivel ? ` · Nv ${c.nivel}` : ''}
${br || cs ? `\n🏆 *RANGO*\n${br ? `• BR: ${br}\n` : ''}${cs ? `• CS: ${cs}\n` : ''}` : ''}${eq.personaje || eq.arma ? `\n🎒 *EQUIPAMIENTO*\n${eq.personaje ? `• Personaje: ${eq.personaje}\n` : ''}${eq.arma ? `• Arma: ${eq.arma}\n` : ''}${eq.mascota ? `• Mascota: ${eq.mascota}\n` : ''}` : ''}${modos.length ? `\n📊 *ESTADÍSTICAS*\n${modos.join('\n')}\n` : ''}
📅 Cuenta creada: *${pf.creada ?? '—'}*
🕹️ Último acceso: *${pf.ultimo_acceso ?? '—'}*${pf.firma ? `\n📝 Bio: ${pf.firma}` : ''}`)
} catch (e) {
  console.log('❌ Error en perfilff:', e.response?.status || e.message)
  enviar('❌ No pude obtener ese perfil. Inténtalo en unos minutos.')
}
}
break

// 🛡️ Información de un clan de Free Fire
case 'clanff':
case 'infoclan': {
const idClan = args.find(a => /^\d{4,15}$/.test(a))
const region = (args.find(a => /^[a-zA-Z]{2,6}$/.test(a)) || 'US').toUpperCase()
if (!idClan) return enviar(`🛡️ Uso: *${prefixo}${comando} ID_DEL_CLAN REGION*\n\n> *Ejemplo:* ${prefixo}${comando} 3045678912 US\n\nRegiones: BR, US, SAC, NA, EUROPE, IND, ID, VN, TH, SG, TW`)
try {
  enviar(`🔎 Buscando el clan *${idClan}* (${region})...`)
  const { data: c } = await axios.get(`${APINAUFRA}/api/freefire/clan`, { params: { id: idClan, region, apikey: NAUFRA_KEY }, timeout: 70000 })
  if (!c?.status || !c.nombre) return enviar(`❌ No encontré el clan *${idClan}* en la región *${region}*. Revisa el ID y la región.`)
  enviar(`🛡️ *CLAN FREE FIRE*

🏷️ Nombre: *${c.nombre}*
🆔 ID: *${idClan}* · 🌎 ${region}${c.nivel ? `\n⭐ Nivel: *${c.nivel}*` : ''}${c.miembros ? `\n👥 Miembros: *${c.miembros}${c.capacidad ? '/' + c.capacidad : ''}*` : ''}${c.capitan ? `\n👑 Capitán: *${c.capitan}*` : ''}${c.creado ? `\n📅 Creado: *${c.creado}*` : ''}`)
} catch (e) {
  console.log('❌ Error en clanff:', e.response?.status || e.message)
  enviar('❌ No pude consultar el clan. Inténtalo en unos minutos.')
}
}
break

// 🏅 Tarjeta de nivel con imagen (canvas de la API)
case 'nivel':
case 'minivel':
case 'tarjeta':
case 'levelcard': {
if(!isReg) return enviar(respuesta.registro)
const XpN = xpOfsender(sender) || 0
const nivelN = levelOfsender(sender)
const baseXp = Rxp(sender)
const progresoN = Math.max(0, Math.min(100, ((XpN - baseXp) / 1000) * 100)).toFixed(1)
let avatarN
try { avatarN = await Naufra.profilePictureUrl(sender, 'image') } catch { avatarN = 'https://i.postimg.cc/85NsPp8j/20260131-152616.jpg' }
const rangoN = String(Mlevel).replace(/[^\p{L}\p{N} ]/gu, '').trim() || 'Sin rango'
const textoN = `*🏅 TU NIVEL*

「✿」 Usuario › @${sender.split('@')[0]}
❖ Nivel › *${nivelN}* ➜ ${nivelN + 1}
☆ Experiencia › *${XpN} / ${baseXp + 1000}*
➨ Progreso › *${progresoN}%*
✐ Rango › ${Mlevel}

> Sube de nivel con *${prefixo}levelup*`
try {
  const tarjetaN = await getBuffer(`${APINAUFRA}/api/canvas/level?apikey=${NAUFRA_KEY}&avatar=${encodeURIComponent(avatarN)}&user=${encodeURIComponent(pushname || sender.split('@')[0])}&level=${nivelN}&xp=${XpN}&rank=${encodeURIComponent(rangoN)}&progress=${progresoN}`)
  if (!tarjetaN) throw new Error('sin imagen')
  await Naufra.sendMessage(from, { image: tarjetaN, caption: textoN, mentions: [sender] }, { quoted: info })
} catch (e) {
  // Si la API falla, al menos se manda con la foto de perfil
  await Naufra.sendMessage(from, { image: { url: avatarN }, caption: textoN, mentions: [sender] }, { quoted: info })
}
}
break

// ══════════════════════════════════════════════════════════
// 📦 COMANDOS: DESCARGAS APK Y VARIOS (parejas, apk, etc.)
// ══════════════════════════════════════════════════════════
case 'descargarapk':
case 'apk': {
if(!isReg) return enviar(respuesta.registro)
  if (!q)
    return enviar('❌ Escribe el nombre de la aplicación\nEjemplo: .apk whatsapp');

  try {

    // 🔎 1️⃣ Buscar app
    const searchURL =
      `${APINAUFRA}/aptoide-search?apikey=${NAUFRA_KEY}&q=${encodeURIComponent(q)}&t=${Date.now()}`;

    const search = await fetchJson(searchURL);

    if (!search.resultado || search.resultado.length === 0)
      return enviar('❌ No se encontró la aplicación');

    const app = search.resultado[0];

    enviar(`*⇓ Descargando:* ${app.nombre}\n⏳ Espera un momento...`);

    // ⬇ 2️⃣ Descargar usando el package
    const downloadURL =
      `${APINAUFRA}/aptoide-download?apikey=${NAUFRA_KEY}&package=${app.paquete}&t=${Date.now()}`;

    await Naufra.sendMessage(from, {
      document: { url: downloadURL },
      mimetype: "application/vnd.android.package-archive",
      fileName: `${app.nombre}.apk`,
      caption:
`📦 *${app.nombre}*
*✰ Rating:* ${app.rating}
*⇓ Descargas:* ${app.descargas}
*❒ Tamaño:* ${app.tamaño}
*❂ Versión:* ${app.version}`
    }, { quoted: info });

  } catch (e) {

    console.log("ERROR APK PRO:", e);
    enviar('❌ Error descargando la aplicación');

  }

}
break;

//Parejas


case 'alea': case 'casar' : case 'parejas':{
  if(!isReg) return enviar(respuesta.registro)
const men1 = groupMembers[Math.floor(Math.random() * groupMetadata.participants.length)]
const men3 = groupMembers[Math.floor(Math.random() * groupMetadata.participants.length)]
const men2 = men1.id
const men4 = men3.id
const rmen = `𝙰 @${men4.split('@')[0]} 𝙻𝙴 𝙶𝚄𝚂𝚃𝙰 @${men2.split('@')[0]} 𝚈 𝙳𝙴𝙱𝙴𝚁𝙸𝙰𝙽 𝙲𝙰𝚂𝙰𝚁𝚂𝙴`
Naufra.sendMessage(from,{text : rmen , mentions :[men4,men2]},{quoted : info})
}
break 





// COMANDOS SIN PREFIJO
default:


// (el antilink se movió más arriba, antes de "if (!isCmd) return", para que revise TODOS los mensajes)

   if (budy.startsWith('=>Duueño')) {
    if (!isOwner) return enviar(respuesta.miowner)
        function Return(sul) {
             sat = JSON.stringify(sul, null, 2)
                  bang = util.format(sat)
                       if (sat == undefined) {
                            bang = util.format(sul)
                            }
                            enviar(bang)
                    }
                    try {
                        enviar(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
                    } catch (e) {
                        enviar(String(e))
                    }
                }
                
                		      		      
              		      		      		      	
                		      		      		      		      		      		      		      		      
}
 
 } catch (e) {

 e = String(e)
if (!e.includes("this.isZero") && !e.includes("Could not find MIME for Buffer <null>") && !e.includes("Cannot read property 'conversation' of null") && !e.includes("Cannot read property 'contextInfo' of undefined") && !e.includes("Cannot set property 'mtype' of undefined") && !e.includes("jid is not defined")) {
console.log('Error : %s', color(e, 'red'))
}
 
 }   
 
 
 
 
 
 
        
    })


    
}
///////////MODIFIC INDEX 
startProo().catch(e => { console.log(chalk.red('❌ Error al iniciar: ' + e.message)); programarReconexion(10000, 'Reintento') })
fs.watchFile('./index.js', (curr, prev) => {
if (curr.mtime.getTime() !== prev.mtime.getTime()) {
console.log(color('  [❗] El archivo Index fue modificada',"blue"));
process.exit()
}
})

