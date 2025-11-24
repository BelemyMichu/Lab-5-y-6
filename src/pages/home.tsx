import { Link } from "react-router";
import "./home.css";
function HomePage() {
  return (
    <div className="home-container">
      <h1>Bienvenido!</h1>
      <Link to="/tasks">
        <button>Lista de tareas</button>
      </Link>
      <Link to="/newtask">
        <button>Crear nueva tarea</button>
      </Link>
    </div>
  );
}

export { HomePage };
