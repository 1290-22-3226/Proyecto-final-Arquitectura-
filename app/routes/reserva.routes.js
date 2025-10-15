module.exports = app => {
  const reservas = require("../controllers/reserva.controller.js");
  var router = require("express").Router();

  // Crear una reserva
  router.post("/create/", reservas.create);

  // Obtener todas las reservas
  router.get("/", reservas.findAll);

  // Obtener una reserva por ID
  router.get("/:id", reservas.findOne);

  // Actualizar una reserva
  router.put("/update/:id", reservas.update);

  // Eliminar una reserva
  router.delete("/delete/:id", reservas.delete);

  // Eliminar todas las reservas
  router.delete("/delete/", reservas.deleteAll);

  // Endpoint base
  app.use("/api/reservas", router);
};
