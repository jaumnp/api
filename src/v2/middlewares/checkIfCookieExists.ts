import type { FastifyReply, FastifyRequest } from "fastify";


export async function checkIfCookieExists(request: FastifyRequest, reply: FastifyReply) {

    let { id }  = request.cookies

    if(!id) {
        reply.status(401).send('Unauthorized!')
    }
}