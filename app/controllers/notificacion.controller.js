const db = require("../models");
const Notificacion = db.notificaciones;
const Op = db.Sequelize.Op;

// Crear notificación
exports.create = (req, res) => {
  const notificacion = {
    mensaje: req.body.mensaje,
    tipo: req.body.tipo,
    estado_envio: req.body.estado_envio || 'pendiente',
    clienteId: req.body.clienteId
  };

  Notificacion.create(notificacion)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener todas
exports.findAll = (req, res) => {
  Notificacion.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener una
exports.findOne = (req, res) => {
  Notificacion.findByPk(req.params.id)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: "Error al obtener notificación." }));
};

// Actualizar
exports.update = (req, res) => {
  Notificacion.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Notificación actualizada." });
      else res.send({ message: "No se pudo actualizar notificación." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar
exports.delete = (req, res) => {
  Notificacion.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Notificación eliminada." });
      else res.send({ message: "No se encontró notificación." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar todas
exports.deleteAll = (req, res) => {
  Notificacion.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} notificaciones eliminadas.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};
