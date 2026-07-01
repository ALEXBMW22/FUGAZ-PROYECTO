/* =========================================================
   FUGAZ — Servidor (Backend con Node.js + Express)
   ---------------------------------------------------------
   El servidor recibe los mensajes (snaps), los guarda y los
   borra automáticamente después de que se ven. Esa lógica es
   el corazón de la app y vive aquí, en el backend.
   ========================================================= */

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Las fotos llegan en base64 (texto largo), por eso subimos el límite del body.
app.use(express.json({ limit: "8mb" }));

// Servimos el frontend (todo lo que está en la carpeta /public).
app.use(express.static(path.join(__dirname, "public")));

/* ---------------------------------------------------------
   "Base de datos" en memoria.
   Usamos un Map (id -> snap). Cuando reinicias el servidor se
   borra todo: perfecto para mensajes fugaces. Más adelante
   puedes cambiarlo por una base de datos real (SQLite, Mongo).
   --------------------------------------------------------- */
const snaps = new Map();

// Genera un id corto y aleatorio para cada snap.
function nuevoId() {
  return Math.random().toString(36).slice(2, 9);
}

/* ---------------------------------------------------------
   CREAR UN SNAP
   El frontend envía: { imagen, caption, duracion }
   Respondemos con el id que se generó.
   --------------------------------------------------------- */
app.post("/api/snaps", (req, res) => {
  const { imagen, caption, duracion } = req.body;

  if (!imagen) {
    return res.status(400).json({ error: "Falta la imagen" });
  }

  const id = nuevoId();
  snaps.set(id, {
    imagen,
    caption: caption || "",
    duracion: Number(duracion) || 5,
    visto: false,
  });

  console.log(`Snap creado: ${id}`);
  res.json({ id });
});

/* ---------------------------------------------------------
   VER UN SNAP
   - Si no existe (o ya desapareció): 404
   - Si ya fue visto antes: 410 (como Snapchat, solo una vez)
   - Si está disponible: lo entregamos, lo marcamos como visto
     y programamos su autodestrucción.
   --------------------------------------------------------- */
app.get("/api/snaps/:id", (req, res) => {
  const id = req.params.id;
  const snap = snaps.get(id);

  if (!snap) {
    return res.status(404).json({ error: "Este mensaje ya desapareció" });
  }

  if (snap.visto) {
    return res.status(410).json({ error: "Este mensaje ya fue visto" });
  }

  // Lo marcamos como visto para que no se pueda abrir de nuevo.
  snap.visto = true;

  // Autodestrucción: lo borramos del servidor cuando termina su tiempo.
  setTimeout(() => {
    snaps.delete(id);
    console.log(`Snap ${id} eliminado del servidor`);
  }, snap.duracion * 1000);

  res.json({
    imagen: snap.imagen,
    caption: snap.caption,
    duracion: snap.duracion,
  });
});

// Arrancamos el servidor.
app.listen(PORT, () => {
  console.log(`Fugaz corriendo en http://localhost:${PORT}`);
});
