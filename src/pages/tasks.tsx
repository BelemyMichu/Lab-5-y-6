import "./task.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Tasktype } from "../types/task";

function TasksPage() {
  const [tasks, setTasks] = useState<Tasktype[]>([]);

  // Cargar desde localStorage
  useEffect(() => {
    const tareasGuardadas = localStorage.getItem("tasks");
    if (!tareasGuardadas) return;

    try {
      const tareas = JSON.parse(tareasGuardadas);

      // Si es un array -> mantenerlo; si es objeto -> convertirlo en array
      if (Array.isArray(tareas)) {
        setTasks(tareas);
      } else if (tareas && typeof tareas === "object") {
        setTasks([tareas]);
      }
    } catch (error) {
      console.error("Error leyendo tareas:", error);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } else {
      localStorage.removeItem("tasks");
    }
  }, [tasks]);

  function handleDelete(id: string) {
    const nuevaLista = tasks.filter((t) => t.id !== id);
    setTasks(nuevaLista);
  }

  function done(id: string) {
    const nuevaLista = tasks.map((t) =>
      t.id === id ? { ...t, completado: !t.completado } : t
    );
    setTasks(nuevaLista);
  }

  function handleClearAll() {
    if (confirm("¿estas seguro que quieres eliminar todas las tareas?")) {
      setTasks([]);
      localStorage.removeItem("tasks");
    }
  }

  return (
    <div>
      <h1>Tasks Page</h1>
      <Link to="/">
        <button>Volver al Home</button>
      </Link>
      <Link to="/newtask">
        <button>Ir a Crear Tareas</button>
      </Link>
      <button onClick={handleClearAll} style={{ marginBottom: "10px" }}>
        Limpiar todas las tareas
      </button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Hecho</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={4}>No hay tareas guardadas</td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td
                  style={{
                    textDecoration: task.completado ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={task.completado}
                    onChange={() => done(task.id)}
                  />
                </td>
                <td>
                  <button onClick={() => handleDelete(task.id)}>x</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export { TasksPage };
