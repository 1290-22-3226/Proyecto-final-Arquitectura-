const db = require("../models");
const Vehiculo = db.vehiculos;
const Op = db.Sequelize.Op;

// Crear un nuevo vehículo
exports.create = (req, res) => {
  if (!req.body.placa) {
    res.status(400).send({ message: "La placa no puede estar vacía." });
    return;
  }

  const vehiculo = {
    placa: req.body.placa,
    marca: req.body.marca,
    modelo: req.body.modelo,
    color: req.body.color,
    clienteId: req.body.clienteId
  };

  Vehiculo.create(vehiculo)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener todos
exports.findAll = (req, res) => {
  Vehiculo.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener uno
exports.findOne = (req, res) => {
  Vehiculo.findByPk(req.params.id)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: "Error al obtener vehículo." }));
};

// Actualizar
exports.update = (req, res) => {
  Vehiculo.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Vehículo actualizado correctamente." });
      else res.send({ message: "No se pudo actualizar vehículo." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar
exports.delete = (req, res) => {
  Vehiculo.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Vehículo eliminado." });
      else res.send({ message: "No se encontró vehículo." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar todos
exports.deleteAll = (req, res) => {
  Vehiculo.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} vehículos eliminados.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};
