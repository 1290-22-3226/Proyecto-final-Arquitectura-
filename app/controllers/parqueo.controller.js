const db = require("../models");
const Parqueo = db.parqueos;
const Op = db.Sequelize.Op;

// Crear un espacio de parqueo
exports.create = (req, res) => {
  if (!req.body.numero_espacio) {
    res.status(400).send({ message: "El número de espacio es obligatorio." });
    return;
  }

  const parqueo = {
    numero_espacio: req.body.numero_espacio,
    ocupado: req.body.ocupado || false,
    reservado: req.body.reservado || false
  };

  Parqueo.create(parqueo)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener todos
exports.findAll = (req, res) => {
  Parqueo.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Obtener uno
exports.findOne = (req, res) => {
  Parqueo.findByPk(req.params.id)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: "Error al obtener espacio." }));
};

// Actualizar
exports.update = (req, res) => {
  Parqueo.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Espacio actualizado." });
      else res.send({ message: "No se pudo actualizar." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar
exports.delete = (req, res) => {
  Parqueo.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Espacio eliminado." });
      else res.send({ message: "No se encontró espacio." });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Eliminar todos
exports.deleteAll = (req, res) => {
  Parqueo.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} espacios eliminados.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Extra: Buscar espacios libres
exports.findFree = (req, res) => {
  Parqueo.findAll({ where: { ocupado: false, reservado: false } })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};
