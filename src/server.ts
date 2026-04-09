import Fastify from "fastify";
import { transacaoRoutes } from "./routes/transacao.routes";
import { authRoutes } from "./routes/auth.routes";
import { sqlite } from "./db";
import crypto from "crypto";
import bcrypt from "bcrypt";
import cors from "@fastify/cors";

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: "*"
});

// 🔹 CRIA TABELAS PRIMEIRO
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS transacoes (
    id TEXT PRIMARY KEY,
    tipo TEXT NOT NULL,
    valor REAL NOT NULL,
    motivo TEXT NOT NULL,
    data TEXT NOT NULL,
    created_at TEXT,
    usuario_id TEXT NOT NULL
  );
`);

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id TEXT PRIMARY KEY,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL
  );
`);

// 🔹 CRIA USUÁRIO PADRÃO (APENAS SE NÃO EXISTIR)
const senhaHash = bcrypt.hashSync("123456", 10);

sqlite.prepare(`
  INSERT OR IGNORE INTO usuarios (id, nome, email, senha)
  VALUES (?, ?, ?, ?)
`).run(
  crypto.randomUUID(),
  "Tesoureiro",
  "tesoureiro@igreja.com",
  senhaHash
);

console.log("authRoutes:", authRoutes);
console.log("transacaoRoutes:", transacaoRoutes);

// 🔹 REGISTRA ROTAS
app.register(authRoutes);
app.register(transacaoRoutes);

app.get("/", async () => {
  return { message: "Sistema Financeiro Igreja 🚀" };
});

app.listen({ port: 3000 }, () => {
  console.log("Servidor rodando 🚀");
});


