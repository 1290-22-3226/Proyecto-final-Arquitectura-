const db = require("../models");
const Reserva = db.reservas;
const Op = db.Sequelize.Op;

// Crear reserva
exports.create = (req, res) => {
  const reserva = {
    fecha_reserva: req.body.fecha_reserva,
    tiempo_reserva: req.body.tiempo_reserva,
    estado: req.body.estado || 'activa',
    clienteId: req.body.clienteId,
    parqueoId: req.body.parqueoId
  };

  Reserva.create(reserva)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener todas
exports.findAll = (req, res) => {
  Reserva.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener una
exports.findOne = (req, res) => {
  Reserva.findByPk(req.params.id)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: "Error al obtener reserva." }));
};

// Actualizar
exports.update = (req, res) => {
  Reserva.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Reserva actualizada." });
      else res.send({ message: "No se pudo actualizar." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar
exports.delete = (req, res) => {
  Reserva.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Reserva eliminada." });
      else res.send({ message: "No se encontró reserva." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar todas
exports.deleteAll = (req, res) => {
  Reserva.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} reservas eliminadas.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};
