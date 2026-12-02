import { createReadStream, readFileSync, statSync } from 'node:fs'
import { dirname, isAbsolute, join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import localVideos from './scripts/local-videos.json'

function servePreviewAsset(request, response, asset) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  const file = statSync(asset, { throwIfNoEntry: false })
  if (!file?.isFile()) {
    response.writeHead(404).end()
    return
  }
  const { size } = file
  const headers = {
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-store',
    'Content-Type': 'video/mp4',
  }
  let start = 0
  let end = size - 1
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '')

  if (range && (range[1] || range[2])) {
    if (range[1]) {
      start = Number(range[1])
      if (range[2]) end = Math.min(Number(range[2]), end)
    } else {
      start = Math.max(0, size - Number(range[2]))
    }
    if (start > end) {
      response.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
      return
    }
    headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size
  }

  headers['Content-Length'] = end - start + 1
  response.writeHead(headers['Content-Range'] ? 206 : 200, headers)
  if (request.method === 'HEAD') {
    response.end()
    return
  }

  const stream = createReadStream(asset, { start, end })
  stream.on('error', (error) => response.destroy(error))
  response.on('close', () => stream.destroy())
  stream.pipe(response)
}

export default defineConfig(({ command, isPreview }) => {
  const defaults = { plugins: [react()] }
  if (command !== 'serve' || isPreview) return defaults

  let root = process.env.PORTFOLIO_LOCAL_MEDIA_ROOT
  if (!root && process.env.PORTFOLIO_PREVIEW_MANIFEST) {
    // Existing preview sessions locate their output folder through the original master.
    const legacy = JSON.parse(readFileSync(process.env.PORTFOLIO_PREVIEW_MANIFEST, 'utf8'))
    const master = legacy['rare-gas.mp4']
    if (master && isAbsolute(master)) root = dirname(dirname(master))
  }
  if (!root) return defaults

  const assets = new Map(Object.entries(localVideos).map(([key, relative]) => [key, join(root, relative)]))
  const mediaPrefix = '/__portfolio_media'

  return {
    plugins: [
      ...defaults.plugins,
      {
        name: 'local-portfolio-media',
        configureServer(server) {
          server.middlewares.use(mediaPrefix, (request, response) => {
            if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(request.socket.remoteAddress)) {
              response.writeHead(403).end()
              return
            }
            const asset = assets.get(request.url.split('?')[0].slice(1))
            if (!asset) {
              response.writeHead(404).end()
              return
            }
            servePreviewAsset(request, response, asset)
          })
        },
      },
    ],
    define: { 'import.meta.env.VITE_FEATURED_MEDIA_BASE': JSON.stringify(mediaPrefix) },
    server: { host: '127.0.0.1' },
  }
})
