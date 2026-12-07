// 📦 Revisa que estén instaladas las librerías correctas antes de prender el bot.
// Si falta Baileys 7.0.2 (o cualquier otra), las instala solo con "npm install".
// Así quien descarga la base solo tiene que escribir: npm start
const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

const pkg = require('./package.json')
const faltantes = []
for (const [nombre, version] of Object.entries(pkg.dependencies || {})) {
  const ruta = path.join(__dirname, 'node_modules', nombre, 'package.json')
  if (!fs.existsSync(ruta)) { faltantes.push(nombre); continue }
  // Baileys tiene que ser exactamente la versión del package.json
  if (nombre === 'baileys') {
    try { if (require(ruta).version !== version.replace(/^[\^~]/, '')) faltantes.push(nombre) } catch (e) { faltantes.push(nombre) }
  }
}

const [mayor] = process.versions.node.split('.').map(Number)
if (mayor < 20) {
  console.log(`\n⚠️  Tienes Node.js ${process.versions.node}. NaufraBot V8 necesita Node.js 20 o más nuevo.`)
  console.log('   Termux:  pkg install nodejs-lts -y      ·  Hosts: elige Node 20 o 22 en el panel.\n')
}

if (faltantes.length) {
  console.log(`\n📦 Instalando lo que falta (${faltantes.slice(0, 5).join(', ')}${faltantes.length > 5 ? '…' : ''}). Solo pasa la primera vez, espera un momento...\n`)
  try {
    execSync('npm install --no-audit --no-fund --legacy-peer-deps', { stdio: 'inherit', cwd: __dirname })
    console.log('\n✅ Listo. Iniciando el bot...\n')
  } catch (e) {
    console.log('\n❌ No se pudo instalar automáticamente. Escribe a mano:  npm install   y luego  npm start\n')
  }
}
