import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ReservationForm from "./components/ReservationForm";
import ReservationList from "./components/ReservationList";

function App() {

  const [reservas, setReservas] = useState(() => {
    const reservasGuardadas = localStorage.getItem("reservas");
    return reservasGuardadas ? JSON.parse(reservasGuardadas) : [];
  });

  useEffect(() => {
    localStorage.setItem("reservas", JSON.stringify(reservas));
  }, [reservas]);

  const agregarReserva = (e) => {
    e.preventDefault();

    const nombre = e.target.nombre.value;
    const fecha = e.target.fecha.value;
    const hora = e.target.hora.value;
    const personas = e.target.personas.value;

    const existeReserva = reservas.find(
      (r) => r.fecha === fecha && r.hora === hora
    );

    if (existeReserva) {
      alert("Ese horario ya está reservado");
      return;
    }

    const nuevaReserva = {
      nombre,
      fecha,
      hora,
      personas
    };

    setReservas([...reservas, nuevaReserva]);
    e.target.reset();
  };

  const eliminarReserva = (index) => {

    const confirmar = window.confirm("¿Seguro que deseas eliminar esta reserva?");

    if (!confirmar) return;

    const nuevasReservas = reservas.filter((_, i) => i !== index);
    setReservas(nuevasReservas);
  };

  return (
    <div>

      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>Reservas del Restaurante</h1>

        <h3>Total de reservas: {reservas.length}</h3>

        <ReservationForm agregarReserva={agregarReserva} />

        <ReservationList 
          reservas={reservas}
          eliminarReserva={eliminarReserva}
        />

      </div>

    </div>
  );
}

export default App;