import config from '../../../knexfile.ts'
import knex from 'knex'
import env from '../env/index.ts'

const db = await knex(config[env.NODE_ENV])

export default db