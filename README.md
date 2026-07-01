# Fugaz 💨

App de **mensajes que desaparecen**, inspirada en la idea principal de Snapchat.
Tomas una foto, le pones un texto y la subes al servidor: se puede ver **una sola vez** y luego el backend la **elimina automáticamente**.

Proyecto full-stack hecho con **Node.js + Express** y **JavaScript** puro en el frontend.

---

## ✨ Qué hace

- Captura una foto desde la cámara del dispositivo.
- Le agregas un texto y eliges cuánto dura (3, 5 o 10 segundos).
- El servidor guarda el mensaje y genera un enlace único.
- Al abrir el enlace, el mensaje se muestra con cuenta regresiva.
- Cuando termina el tiempo, **el servidor borra el mensaje**. Si intentas verlo otra vez, ya no existe.

---

## 🛠️ Tecnologías

- **Node.js** + **Express** (backend / API REST)
- **JavaScript** (lógica del frontend)
- **HTML / CSS** (interfaz)
- Almacenamiento **en memoria** (sin base de datos, ideal para mensajes efímeros)

---

## ▶️ Cómo ejecutarlo

Necesitas tener [Node.js](https://nodejs.org) instalado.

```bash
# 1. Instala las dependencias
npm install

# 2. Arranca el servidor
npm start
```

Luego abre en tu navegador:

```
http://localhost:3000
```

---

## 🧠 Cómo funciona (la parte interesante del backend)

El servidor expone dos rutas:

| Método | Ruta              | Qué hace                                              |
|--------|-------------------|------------------------------------------------------|
| POST   | `/api/snaps`      | Crea un mensaje y devuelve su `id`                   |
| GET    | `/api/snaps/:id`  | Entrega el mensaje **una vez** y programa su borrado |

La lógica clave: cuando alguien ve un mensaje, el servidor lo marca como visto
y usa `setTimeout` para **eliminarlo** cuando termina su tiempo. Así el dato
deja de existir en el servidor, igual que un mensaje real que desaparece.

---

## 🚀 Ideas para seguir mejorándolo

- Reemplazar el almacenamiento en memoria por una base de datos (SQLite o MongoDB).
- Agregar filtros a la foto (blanco y negro, sepia) manipulando el canvas.
- Permitir dibujar sobre la imagen.
- Agregar cuentas de usuario y login.
- Desplegarlo en línea (Render, Railway o Fly.io).

---

## 👤 Autor

**Freddy Alejandro Berrocal Nolasco**
Desarrollador backend · Node.js & JavaScript
