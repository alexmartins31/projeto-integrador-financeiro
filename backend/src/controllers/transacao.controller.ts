import { FastifyRequest, FastifyReply } from "fastify";
import {
  criarTransacao,
  listarTransacoes,
  resumoFinanceiro,
  atualizarTransacao,
  deletarTransacao
} from "../services/transacao.service";

export async function criar(request: FastifyRequest, reply: FastifyReply) {
  const body = request.body as any;

  const transacao = await criarTransacao({
    tipo: body.tipo,
    valor: Number(body.valor),
    motivo: body.motivo,
    data: body.data
  });

  return reply.status(201).send(transacao);
}

export async function listar(request: FastifyRequest, reply: FastifyReply) {
  const transacoes = await listarTransacoes();
  return reply.send(transacoes);
}

export async function resumo(request: FastifyRequest, reply: FastifyReply) {
  const dados = await resumoFinanceiro();
  return reply.send(dados);
}

export async function atualizar(request: FastifyRequest, reply: FastifyReply) {
  const { id } = request.params as any;
  const body = request.body as any;

  const transacao = await atualizarTransacao(id, {
    tipo: body.tipo,
    valor: Number(body.valor),
    motivo: body.motivo,
    data: body.data
  });

  return reply.send(transacao);
}

export async function remover(request: FastifyRequest, reply: FastifyReply) {
  const { id } = request.params as any;

  await deletarTransacao(id);

  return reply.send({ message: "Transação removida" });
}