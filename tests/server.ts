import { createServer } from 'vite'

// Keep the server in the runner so shutdown doesn't depend on Windows process trees.
export default async function serveReview() {
  const server = await createServer({
    server: { host: '127.0.0.1', port: 4173, strictPort: true },
  })
  await server.listen()
  return () => server.close()
}
