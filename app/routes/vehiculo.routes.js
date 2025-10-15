module.exports = app => {
  const vehiculos = require("../controllers/vehiculo.controller.js");
  var router = require("express").Router();

  // Crear un nuevo vehículo
  router.post("/create/", vehiculos.create);

  // Obtener todos los vehículos
  router.get("/", vehiculos.findAll);

  // Obtener un vehículo por ID
  router.get("/:id", vehiculos.findOne);

  // Actualizar un vehículo por ID
  router.put("/update/:id", vehiculos.update);

  // Eliminar un vehículo por ID
  router.delete("/delete/:id", vehiculos.delete);

  // Eliminar todos los vehículos
  router.delete("/delete/", vehiculos.deleteAll);

  // Endpoint base
  app.use("/api/vehiculos", router);
};
