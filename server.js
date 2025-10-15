const express = require("express");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// Middleware para leer JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base de datos
const db = require("./app/models");

db.sequelize.sync()
  .then(() => {
    console.log("✅ Base de datos sincronizada correctamente.");
  })
  .catch((err) => {
    console.log("❌ Error al sincronizar la base de datos: " + err.message);
  });

// Ruta raíz de bienvenida
app.get("/", (req, res) => {
  res.json({ message: "🚀 Bienvenido a la API de Parqueo ZONE 404" });
});

// Rutas de la API
require("./app/routes/cliente.routes")(app);
require("./app/routes/vehiculo.routes")(app);
require("./app/routes/parqueo.routes")(app);
require("./app/routes/reserva.routes")(app);
require("./app/routes/notificacion.routes")(app);

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en el puerto ${PORT}.`);
});

