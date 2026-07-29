import { databaseConfig } from './database.config';

export default () => ({
  port: Number(process.env.PORT ?? 3000),
  database: databaseConfig(),
});
