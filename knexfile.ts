const config = {
  development: {
    client: "sqlite3",
    connection: {
      filename: "./src/v2/database/db.sqlite",
    },
    useNullAsDefault: true,
    migrations: {
      extension: "ts",
      directory: "./src/v2/database/migrations",
    },
  },
  production: {
    client: "sqlite3",
    connection: {
      filename: "./src/v2/database/db.sqlite",
    },
    useNullAsDefault: true,
    migrations: {
      extension: "ts",
      directory: "./src/v2/database/migrations",
    },
  },
  test: {
    client: "sqlite3",
    connection: {
      filename: "./src/v2/database/db.sqlite",
    },
    useNullAsDefault: true,
    migrations: {
      extension: "ts",
      directory: "./src/v2/database/migrations",
    },
  },
};

export default config;