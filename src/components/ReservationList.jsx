function ReservationList({ reservas, eliminarReserva }) {

  if (reservas.length === 0) {
    return <p>No hay reservas registradas.</p>;
  }

  return (
    <div>

      <h2>Lista de Reservas</h2>

      {reservas.map((reserva, index) => (

        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            backgroundColor: "#f9f9f9"
          }}
        >

          <p><strong>Nombre:</strong> {reserva.nombre}</p>
          <p><strong>Fecha:</strong> {reserva.fecha}</p>
          <p><strong>Hora:</strong> {reserva.hora}</p>
          <p><strong>Personas:</strong> {reserva.personas}</p>

          <button
            onClick={() => eliminarReserva(index)}
            style={{
              backgroundColor: "#ff4d4d",
              color: "white",
              border: "none",
              padding: "8px 12px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Eliminar
          </button>

        </div>

      ))}

    </div>
  );
}

export default ReservationList;