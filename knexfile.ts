const config = {
  development: {
    client: "sqlite3",
    connection: {
      filename: "./src/v2/database/db.sqlite",
    },
  },
  production: {
    client: "sqlite3",
    connection: {
      filename: "./src/v2/database/db.sqlite",
    },
  },
  test: {
    client: "sqlite3",
    connection: {
      filename: "./src/v2/database/db.sqlite",
    },
  },
  useNullAsDefault: true,
  migrations: {
    extension: "ts",
    directory: "./src/v2/database/migrations",
  },
};

export default config;
