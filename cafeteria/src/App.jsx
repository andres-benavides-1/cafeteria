import { useState } from "react";
import MenuDisponible from "./components/MenuDisponible";
import OrdenPedido from "./components/OrdenPedido";

export default function App() {
  const [platoElegido, setPlatoElegido] = useState(null);

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", padding: 16 }}>
      <h1>Cafetería Universitaria</h1>
      <MenuDisponible onSeleccionar={setPlatoElegido} seleccionado={platoElegido} />
      <OrdenPedido plato={platoElegido} onConfirmado={() => setPlatoElegido(null)} />
    </div>
  );
}