import type { FastifyInstance } from "fastify";

import database from '../database/connect.ts'
import z, { custom } from "zod";
import { checkIfCookieExists } from "../middlewares/checkIfCookieExists.ts";
import { randomUUID } from "node:crypto";

export async function userRoutes(app: FastifyInstance) {
  app.get("/users", { preHandler: [checkIfCookieExists] }, async (request, reply) => {
    try {
      const users = await database("users").select("*").where('id', request.cookies.id);

      return reply
        .status(200)
        .headers({
          "Content-Type": "application/json",
        })
        .send(users);
    } catch (e) {
      console.log(e);
      return reply.status(400).send("Tente mais tarde!");
    }
  });

  app.post('/register', async (request, reply) => {
    try {
        const nameTyped = z.object({
            name: z.string()
        })

        const { name } = nameTyped.parse(request.body)
        const customID = randomUUID()

        await database('users').insert({ id: customID, name })
        reply.cookie('id', customID, {
            path: '/',
            maxAge: 60 * 60 * 24 * 7
        })

        return reply.status(201).send(`Sucesso`)
    } catch (e) {
        console.log(e)
        return reply.status(400).send('Algo deu errado!')
    }
})
}
