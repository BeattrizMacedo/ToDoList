import { useState, useEffect } from "react";
import { Check, Trash2 } from "lucide-react";

import {
  listarTarefas,
  criarTarefa,
  excluirTarefa,
  atualizarTarefa,
} from "./api";

import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Carrega as tarefas ao abrir a página
  useEffect(() => {
    async function carregarTarefas() {
      try {
        const dados = await listarTarefas();
        setTarefas(dados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarTarefas();
  }, []);

  // Adiciona uma nova tarefa
  async function adicionarTarefa(event) {
    event.preventDefault();

    const texto = titulo.trim();

    if (!texto) {
      return;
    }

    try {
      setErro("");

      const novaTarefa = await criarTarefa(texto);

      setTarefas((anteriores) => [
        {
          objectId: novaTarefa.objectId,
          titulo: texto,
          concluida: false,
        },
        ...anteriores,
      ]);

      setTitulo("");
    } catch (error) {
      setErro(error.message);
    }
  }

  // Remove uma tarefa
  async function removerTarefa(objectId) {
    try {
      setErro("");

      await excluirTarefa(objectId);

      setTarefas((anteriores) =>
        anteriores.filter(
          (tarefa) => tarefa.objectId !== objectId
        )
      );
    } catch (error) {
      setErro(error.message);
    }
  }

  // Marca ou desmarca uma tarefa
  async function alternarConclusao(tarefa) {
    try {
      setErro("");

      const novoEstado = !tarefa.concluida;

      await atualizarTarefa(
        tarefa.objectId,
        novoEstado
      );

      setTarefas((anteriores) =>
        anteriores.map((item) =>
          item.objectId === tarefa.objectId
            ? { ...item, concluida: novoEstado }
            : item
        )
      );
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <main className="container">
      <h1>Minhas tarefas</h1>

      <form
        className="task-form"
        onSubmit={adicionarTarefa}
      >
        <input
          type="text"
          placeholder="Adicione uma tarefa..."
          aria-label="Nova tarefa"
          value={titulo}
          onChange={(event) =>
            setTitulo(event.target.value)
          }
          required
        />

        <button type="submit">
          Adicionar
        </button>
      </form>

      {erro && (
        <p className="error-message" role="alert">
          {erro}
        </p>
      )}

      {carregando ? (
        <p className="status-message">
          Carregando tarefas...
        </p>
      ) : (
        <>
          {tarefas.length === 0 && (
            <p className="status-message">
              Nenhuma tarefa cadastrada.
            </p>
          )}

          <ul className="task-list">
            {tarefas.map((tarefa) => (
              <li
                key={tarefa.objectId}
                className={`task-item ${tarefa.concluida ? "completed" : ""
                  }`}
              >
                <span className="task-title">
                  {tarefa.titulo}
                </span>

                <div className="task-actions">
                  <button
                    type="button"
                    className="icon-button"
                    aria-label="Alterar conclusão da tarefa"
                    onClick={() =>
                      alternarConclusao(tarefa)
                    }
                  >
                    <Check size={20} />
                  </button>

                  <button
                    type="button"
                    className="icon-button"
                    aria-label="Excluir tarefa"
                    onClick={() =>
                      removerTarefa(tarefa.objectId)
                    }
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

export default App;