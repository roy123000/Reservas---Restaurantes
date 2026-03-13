function ReservationForm({ agregarReserva }) {

  return (

    <form
      onSubmit={agregarReserva}
      style={{
        marginBottom: "20px",
        display: "flex",
        gap: "10px",
        flexWrap: "wrap"
      }}
    >

      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        required
      />

      <input
        type="date"
        name="fecha"
        required
      />

      <input
        type="time"
        name="hora"
        required
      />

      <input
        type="number"
        name="personas"
        placeholder="Personas"
        required
      />

      <button
        type="submit"
        style={{
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          padding: "8px 15px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Reservar
      </button>

    </form>

  );
}

export default ReservationForm;