import config from '../../../knexfile.ts'
import knex from 'knex'
import env from '../env/index.ts'

const database = await knex(config[env.NODE_ENV])

export default database