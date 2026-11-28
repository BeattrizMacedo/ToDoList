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
  const [dataHora, setDataHora] = useState(new Date());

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

  useEffect(() => {
    const intervalo = setInterval(() => {
      setDataHora(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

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
      <h1>Just do it.</h1>

      <form
        className="task-form"
        onSubmit={adicionarTarefa}
      >
        <input
          type="text"
          placeholder="Add a task."
          aria-label="New task"
          value={titulo}
          onChange={(event) =>
            setTitulo(event.target.value)
          }
          required
        />

        <button type="submit">
          I Got This!
        </button>
      </form>

      <p className="date-time">
        {dataHora.toLocaleString("pt-BR")}
      </p>

      {erro && (
        <p className="error-message" role="alert">
          {erro}
        </p>
      )}

      {carregando ? (
        <p className="status-message">
          Loading tasks...
        </p>
      ) : (
        <>
          {tarefas.length === 0 && (
            <p className="status-message">
              No tasks yet.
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
                    aria-label="Toggle task completion"
                    onClick={() =>
                      alternarConclusao(tarefa)
                    }
                  >
                    <Check size={20} />
                  </button>

                  <button
                    type="button"
                    className="icon-button"
                    aria-label="Delete task"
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