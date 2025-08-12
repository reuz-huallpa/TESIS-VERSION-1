import React, { useEffect, useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("Cargando...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/ping")
      .then((res) => res.text())
      .then((data) => setMensaje(data))
      .catch((error) => setMensaje("Error al conectar con el backend"));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{mensaje}</h1>
    </div>
  );
}

export default App;
