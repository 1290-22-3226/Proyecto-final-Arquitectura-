module.exports = app => {
  const clientes = require("../controllers/cliente.controller.js");
  var router = require("express").Router();

  // Crear un nuevo cliente
  router.post("/create", clientes.create);

  // Obtener todos los clientes
  router.get("/", clientes.findAll);

  // Obtener clientes activos
  router.get("/status", clientes.findAllStatus);

  // Obtener un cliente por id
  router.get("/:id", clientes.findOne);

  // Actualizar cliente
  router.put("/update/:id", clientes.update);

  // Eliminar cliente
  router.delete("/delete/:id", clientes.delete);

  // Eliminar todos los clientes
  router.delete("/delete", clientes.deleteAll);

  // Registrar rutas con prefijo
  app.use("/api/customer", router);
};
