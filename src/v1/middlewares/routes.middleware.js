import { routes } from '../routes.js'

export async function routerMiddleware({ req, res }) {
    const { method, url } = req;

    const route = routes.find(r => r.method == method && r.path == url);

    if(!route) return res.writeHead(404).end('Rota não encontrada!');

    route.controller({ req, res });
}