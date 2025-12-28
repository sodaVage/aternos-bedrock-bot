const bedrock = require('bedrock-protocol')

function startBot() {
  console.log('🔌 Подключение к серверу...')

  const client = bedrock.createClient({
    host: 'IvanKrasavchik228.aternos.me',
    port: 27655,
    auth: 'microsoft',
    version: '1.21.130'
  })

  client.on('join', () => {
    console.log('✅ Бот успешно зашел на сервер')
  })

  client.on('disconnect', (packet) => {
    console.log('❌ Отключен от сервера')
    console.log('🔁 Повторное подключение через 10 секунд...')
    setTimeout(startBot, 10000)
  })

  client.on('error', (err) => {
    console.log('⚠️ Ошибка:', err.message)
  })
}

startBot()

// Анти-сон Replit
setInterval(() => {
  console.log('⏳ Бот активен')
}, 60000)
