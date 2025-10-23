import knex from "knex";

export const db = knex({
  client: "pg",
  connection: {
    host: process.env.PG_HOST || "localhost",
    port: Number(process.env.PG_PORT) || 5432,
    user: process.env.PG_USER || "postgres",
    password: process.env.PG_PASSWORD || "postgres",
    database: process.env.PG_DATABASE || "sensors_service"
  },
  pool: { min: 2, max: 10 }
});
