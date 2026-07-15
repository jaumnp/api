import { controllers } from "./controllers/publiControllers.js";

const controller = controllers();

export const routes = [
    {
        path: '/',
        method: 'POST',
        controller: controller.testPost
    },
]