const API_URL = "http://localhost:3000";

export async function login(email: string, senha: string) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha })
  });

  return res.json();
}

export async function listarTransacoes(token: string) {
  const res = await fetch("http://127.0.0.1:3000/transacoes", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.json();
}

export async function criarTransacao(token: string, data: any) {
  const res = await fetch("http://127.0.0.1:3000/transacoes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  return res.json();
}

export async function deletarTransacao(token: string, id: string) {
  await fetch(`http://127.0.0.1:3000/transacoes/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export async function atualizarTransacao(token: string, id: string, data: any) {
  const res = await fetch(`http://127.0.0.1:3000/transacoes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  return res.json();
}
