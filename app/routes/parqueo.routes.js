module.exports = app => {
  const parqueos = require("../controllers/parqueo.controller.js");
  var router = require("express").Router();

  // Crear nuevo espacio de parqueo
  router.post("/create/", parqueos.create);

  // Obtener todos los espacios
  router.get("/", parqueos.findAll);

  // Obtener espacios libres
  router.get("/libres", parqueos.findFree);

  // Obtener un espacio por ID
  router.get("/:id", parqueos.findOne);

  // Actualizar un espacio
  router.put("/update/:id", parqueos.update);

  // Eliminar un espacio
  router.delete("/delete/:id", parqueos.delete);

  // Eliminar todos
  router.delete("/delete/", parqueos.deleteAll);

  // Endpoint base
  app.use("/api/parqueos", router);
};
