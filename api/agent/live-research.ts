import serverBundle from '../../server-build/server.cjs';

const createApp = (serverBundle as any).createApp as () => Promise<any>;
let appPromise: ReturnType<typeof createApp> | undefined;

// Explicit Vercel function route for the nested research endpoint.
// Normalize the URL so Express always receives the route it registers.
export default async function handler(req: any, res: any) {
  appPromise ??= createApp();
  const app = await appPromise;
  req.url = '/api/agent/live-research';
  req.originalUrl = '/api/agent/live-research';
  return app(req, res);
}
