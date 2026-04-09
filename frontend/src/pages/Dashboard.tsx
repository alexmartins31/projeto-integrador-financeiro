import { useEffect, useState } from "react";
import { listarTransacoes, criarTransacao, deletarTransacao, atualizarTransacao} from "../services/api";

export default function Dashboard() {
  const [transacoes, setTransacoes] = useState<any[]>([]);

  const [tipo, setTipo] = useState("entrada");
  const [valor, setValor] = useState("");
  const [motivo, setMotivo] = useState("");
  const [data, setData] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const token = localStorage.getItem("token") || "";
  
  async function carregar() {
    const data = await listarTransacoes(token);
    setTransacoes(data);
  }

  async function handleDelete(id: string) {
  await deletarTransacao(token, id);
  carregar();
}

  async function handleCriar() {
    await criarTransacao(token, {
      tipo,
      valor: Number(valor),
      motivo,
      data
    });

    setValor("");
    setMotivo("");
    setData("");

    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard 💰</h2>

      <h3>Nova Transação</h3>

      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="entrada">Entrada</option>
        <option value="saida">Saída</option>
      </select>

      <br /><br />

      <input
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Motivo"
        value={motivo}
        onChange={(e) => setMotivo(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />

      <br /><br />

      <button onClick={handleCriar}>Adicionar</button>

      <hr />

      <h3>Transações</h3>

      {transacoes.map((t) => (
        <div key={t.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><strong>Tipo:</strong> {t.tipo}</p>
          <p><strong>Valor:</strong> {t.valor}</p>
          <p><strong>Motivo:</strong> {t.motivo}</p>
          <p><strong>Data:</strong> {t.data}</p>
          <button onClick={() => handleDelete(t.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}