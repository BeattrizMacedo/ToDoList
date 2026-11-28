const API_URL =
  "https://parseapi.back4app.com/parse/classes/Tarefa";

const HEADERS = {
  "X-Parse-Application-Id": import.meta.env.VITE_APP_ID,
  "X-Parse-REST-API-Key": import.meta.env.VITE_REST_KEY,
  "Content-Type": "application/json",
};

async function verificarResposta(response) {
  if (!response.ok) {
    const erro = await response.json().catch(() => ({}));

    throw new Error(
      erro.error || "Erro na comunicação com o Back4App."
    );
  }

  return response.json();
}

export async function listarTarefas() {
  const response = await fetch(
    `${API_URL}?order=-createdAt`,
    {
      method: "GET",
      headers: HEADERS,
    }
  );

  const dados = await verificarResposta(response);

  return dados.results;
}

export async function criarTarefa(titulo) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: HEADERS,
    body: JSON.stringify({
      titulo: titulo,
      concluida: false,
    }),
  });

  return verificarResposta(response);
}

export async function excluirTarefa(objectId) {
  const response = await fetch(
    `${API_URL}/${objectId}`,
    {
      method: "DELETE",
      headers: HEADERS,
    }
  );

  return verificarResposta(response);
}

export async function atualizarTarefa(objectId, concluida) {
  const response = await fetch(
    `${API_URL}/${objectId}`,
    {
      method: "PUT",
      headers: HEADERS,
      body: JSON.stringify({
        concluida: concluida,
      }),
    }
  );

  return verificarResposta(response);
}