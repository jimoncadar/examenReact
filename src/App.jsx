import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import "./Dashboard.css";

const tarjetas = [
  {
    id: 1,
    title: "Bases de Datos",
    description: "Fundamentos de modelado y consultas SQL",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop",
  },
  {
    id: 2,
    title: "Programación Web",
    description: "React en el frontend y Laravel en el backend",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=200&fit=crop",
  },
  {
    id: 3,
    title: "Robótica",
    description: "Arduino y control de circuitos electrónicos",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=200&fit=crop",
  },
];


function Inicio() {
  return (
    <>
      <h1 className="titulo">Bienvenidos</h1>
      <p className="tarjeta-descripcion">Aqui se verán tarjetas estadísticas</p>
    </>
  );
}


function MisClases() {
  return (
    <>
      <h1 className="titulo">Módulos disponibles</h1>
      <div className="grilla-tarjeta">
        {tarjetas.map((tarjeta) => (
          <div className="tarjeta" key={tarjeta.id}>
            <img className="tarjeta-imagen" src={tarjeta.image} alt={tarjeta.title} />
            <div className="tarjeta-body">
              <h3 className="tarjeta-titulo">{tarjeta.title}</h3>
              <p className="tarjeta-descripcion">{tarjeta.description}</p>
              <button className="tarjeta-boton">Suscribirse</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}


function Docentes() {
  return (
    <>
      <h1 className="titulo">Docentes</h1>
      <p className="tarjeta-descripcion">Administración de docentes.</p>
    </>
  );
}

export default function Dashboard() {
  return (
    
      <div className="dashboard">
        <div className="barraTitulo">
          <h1>Asignación Clases</h1>
        </div>
        <nav className="navVertical">
          <div className="navVertical-usuario">Usuario: Pepito</div>
          <Link to="/"  className="navVertical-enlace">Inicio</Link>
          <Link to="/clases" className="navVertical-enlace">Mis Clases</Link>
          <Link to="/docentes" className="navVertical-enlace">Docentes</Link>
        </nav>

        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/clases" element={<MisClases />} />
            <Route path="/docentes" element={<Docentes />} />
          </Routes>
        </main>
      </div>
    
  );
}