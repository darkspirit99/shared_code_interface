import express from 'express'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { Server } from 'socket.io'
import { YSocketIO } from 'y-socket.io/dist/server'

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer)

new YSocketIO(io, { gc: true }).initialize()

app.get('/health', (_request, response) => response.json({ ok: true }))
const sources = {
  app: 'frontend/src/app/App.jsx',
  overview: 'frontend/src/app/ProjectOverview.jsx',
  styles: 'frontend/src/app/App.css',
  server: 'backend/server.js',
  docker: 'Dockerfile',
}

for (const [name, path] of Object.entries(sources)) {
  const file = fileURLToPath(new URL('../' + path, import.meta.url))
  app.get('/source/' + name, (_request, response) => {
    response.type('text/plain').set('X-Content-Type-Options', 'nosniff').sendFile(file)
  })
}

app.use(express.static(fileURLToPath(new URL('../frontend/dist/', import.meta.url))))

const port = process.env.PORT || 3000
const host = process.env.HOST || '127.0.0.1'
httpServer.listen(port, host, () => console.log(`SharedCodeInterface listening on port ${port}`))
