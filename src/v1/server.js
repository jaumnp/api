import http from 'node:http';
import { bodyMiddleware } from './middlewares/body.middleware.js';
import { routerMiddleware } from './middlewares/routes.middleware.js';

const PORT = 3000;

const app = http.createServer(async (req, res) => {
    await bodyMiddleware({ req, res });
    await routerMiddleware({ req, res });
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));