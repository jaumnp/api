import { fastify } from 'fastify'
import db from './database/connect.ts'
import env from './env/index.ts'

const app = fastify()
const database = db

interface CreateUserBody {
    name: string;
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/users', async (_, res) => {

    try {
        const users = await database('users').select('*')

        return res.status(200).headers({
            'Content-Type': 'application/json'
        }).send(users)
    } catch (e) {
        console.log(e)
        return res.status(400).send('Tente mais tarde!')
    }
})

app.post<{ Body: CreateUserBody }>('/users', async (req, res) => {
    try {
        const { name } = req.body
        await database('users').insert({ name })
        return res.status(201).send(`Sucesso`)
    } catch (e) {
        console.log(e)
        return res.status(400).send('Algo deu errado!')
    }
})

app.listen({ port: env.PORT }, () => {
    console.log('Servidor rodando na porta: ', env.PORT)
})