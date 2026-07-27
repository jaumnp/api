import { test, beforeAll, afterAll, afterEach } from 'vitest'
import { execSync } from 'node:child_process'
import { app } from '../app.ts'
import supertest from 'supertest'

beforeAll(async () => {
    app.ready()
})

afterAll(async () => {
    app.close()
})

afterEach(async () => {
    execSync('npm run knex -- migrate:rollback --all')
    execSync('npm run knex -- migrate:latest')
})

test('Testando listar usuarios', async () => {
    await supertest(app.server).get('/users')
})

test('Testando a criacao de um usuario', async () => {
    await supertest(app.server).post('/register').send({
        id: 'adjawdaw', 
        name: 'Teste'
    }).expect(201)
})