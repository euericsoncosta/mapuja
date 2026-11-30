import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'prisma/config';

// Segredos só em variáveis de ambiente. Em desenvolvimento, lidos do arquivo .env na raiz do repositório.
const envRaiz = path.resolve(import.meta.dirname, '..', '..', '.env');
if (!process.env.DATABASE_URL && fs.existsSync(envRaiz)) process.loadEnvFile(envRaiz);

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
