import { fastify } from 'fastify'
import env from './env/index.ts'
import cookie from '@fastify/cookie'
import { userRoutes } from './routes/userRoutes.ts'

const app = fastify()

app.register(cookie)
app.register(userRoutes)

app.listen({ port: env.PORT }, () => {
    console.log('Servidor rodando na porta: ', env.PORT)
})