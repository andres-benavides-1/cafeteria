import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export default function OrdenPedido({ plato, onConfirmado }) {
  const [cliente, setCliente] = useState("");
  const [cantidad, setCantidad] = useState(1);

  if (!plato) return <p>Selecciona un plato del menú.</p>;

  const total = plato.precio * cantidad;

  const confirmar = async (e) => {
    e.preventDefault();
    if (!cliente.trim() || cantidad < 1) return;
    try {
      await addDoc(collection(db, "pedidos"), {
        platoSeleccionado: plato.plato,
        precio: plato.precio,
        cliente: cliente.trim(),
        cantidad: Number(cantidad),
        total,
      });
      alert("¡Pedido guardado!");
      setCliente("");
      setCantidad(1);
      onConfirmado?.();
    } catch (err) {
      console.error(err);
      alert("Error al guardar el pedido");
    }
  };

  return (
    <form onSubmit={confirmar}>
      <h2>Tu pedido</h2>
      <p>Plato: <b>{plato.plato}</b> (${plato.precio})</p>
      <input
        placeholder="Nombre del estudiante"
        value={cliente}
        onChange={(e) => setCliente(e.target.value)}
      />
      <input
        type="number"
        min="1"
        value={cantidad}
        onChange={(e) => setCantidad(Number(e.target.value))}
      />
      <p>Total: <b>${total}</b></p>
      <button type="submit">Confirmar pedido</button>
    </form>
  );
}