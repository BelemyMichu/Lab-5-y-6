import "./newTask.css";
import { Link } from "react-router";
import type { Tasktype } from "../types/task";
import { useState } from "react";

function NewtaskPage() {
  const InitialState: Tasktype = {
    id: "",
    title: "",
    completado: false,
  };

  const [task, setTask] = useState<Tasktype>(InitialState);

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setTask({
      ...task,
      [name]: value,
      id: Date.now().toString(), // genera id nuevo
    });
  }

  function handleSavetask(e: React.FormEvent) {
    e.preventDefault();

    //tareas existentes
    const tGuardadas = localStorage.getItem("tasks");
    const tasks: Tasktype[] = tGuardadas ? JSON.parse(tGuardadas) : [];

    // agregar la nueva tarea
    const nuevaTarea = [...tasks, task];

    // guardar
    localStorage.setItem("tasks", JSON.stringify(nuevaTarea));

    alert("Tarea guardada exitosamente");

    // limpiar inputs
    setTask(InitialState);
  }

  return (
    <div>
      <Link to="/">
        <button>Volver al Home</button>
      </Link>
      <Link to="/tasks">
        <button>Ir a Tareas</button>
      </Link>

      <form onSubmit={handleSavetask}>
        <h1>Crear nueva tarea</h1>

        <label>Título:</label>
        <br />

        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleInputChange}
          required
        />

        <br />

        <button type="submit">Guardar</button>
      </form>

      <p>Título: {task.title}</p>
      <p>ID: {task.id}</p>
    </div>
  );
}

export { NewtaskPage };
