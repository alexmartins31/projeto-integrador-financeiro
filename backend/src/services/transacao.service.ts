import { db } from "../db";
import { transacoes } from "../models/transacao.model";
import crypto from "crypto";
import { eq } from "drizzle-orm";

export async function criarTransacao(data: {
  tipo: string;
  valor: number;
  motivo: string;
  data: string;
}) {
  const nova = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString()
  };

  await db.insert(transacoes).values(nova);

  return nova;
}

export async function listarTransacoes() {
  return db.select().from(transacoes);
}

export async function resumoFinanceiro() {
  const todas = await db.select().from(transacoes);

  const totalEntradas = todas
    .filter(t => t.tipo === "entrada")
    .reduce((acc, t) => acc + Number(t.valor), 0);

  const totalSaidas = todas
    .filter(t => t.tipo === "saida")
    .reduce((acc, t) => acc + Number(t.valor), 0);

  return {
    entradas: totalEntradas,
    saidas: totalSaidas,
    saldo: totalEntradas - totalSaidas
  };
}

export async function atualizarTransacao(id: string, data: any) {
  await db
    .update(transacoes)
    .set(data)
    .where(eq(transacoes.id, id));

  return { id, ...data };
}

export async function deletarTransacao(id: string) {
  await db
    .delete(transacoes)
    .where(eq(transacoes.id, id));
}