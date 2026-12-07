import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";

export default function MenuDisponible({ onSeleccionar, seleccionado }) {
  const [platos, setPlatos] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "menu_dia"), (snap) => {
      setPlatos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <h2>Menú del día</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {platos.map((p) => (
          <li
            key={p.id}
            onClick={() => p.disponible && onSeleccionar(p)}
            style={{
              padding: 10,
              margin: "6px 0",
              border: "1px solid #ccc",
              borderRadius: 8,
              cursor: p.disponible ? "pointer" : "not-allowed",
              opacity: p.disponible ? 1 : 0.5,
              background: seleccionado?.id === p.id ? "#d9f2d9" : "transparent",
            }}
          >
            {p.plato} — ${p.precio} {!p.disponible && "(agotado)"}
          </li>
        ))}
      </ul>
    </div>
  );
}