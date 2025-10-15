module.exports = app => {
  const notificaciones = require("../controllers/notificacion.controller.js");
  var router = require("express").Router();

  // Crear una notificación
  router.post("/create/", notificaciones.create);

  // Obtener todas las notificaciones
  router.get("/", notificaciones.findAll);

  // Obtener una notificación por ID
  router.get("/:id", notificaciones.findOne);

  // Actualizar una notificación
  router.put("/update/:id", notificaciones.update);

  // Eliminar una notificación
  router.delete("/delete/:id", notificaciones.delete);

  // Eliminar todas las notificaciones
  router.delete("/delete/", notificaciones.deleteAll);

  // Endpoint base
  app.use("/api/notificaciones", router);
};
