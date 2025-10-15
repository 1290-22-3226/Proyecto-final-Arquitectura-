const db = require("../models");
const Cliente = db.Cliente;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.nombre) {
    res.status(400).send({ message: "El nombre no puede estar vacío." });
    return;
  }

  const cliente = {
    nombre: req.body.nombre,
    apellido: req.body.apellido,
    direccion: req.body.direccion,
    correo: req.body.correo,
    telefono: req.body.telefono,
    ingreso: req.body.ingreso,
    status: req.body.status ? req.body.status : false
  };

  Cliente.create(cliente)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({ message: err.message || "Ocurrió un error al crear el cliente." });
    });
};

exports.findAll = (req, res) => {
  const nombre = req.query.nombre;
  const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

  Cliente.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({ message: err.message || "Ocurrió un error al recuperar los clientes." });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Cliente.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `No se encontró el cliente con id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({ message: "Error al recuperar el cliente con id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Cliente.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Cliente actualizado correctamente." });
      else res.send({ message: `No se pudo actualizar el cliente con id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({ message: "Error al actualizar el cliente con id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Cliente.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Cliente eliminado correctamente." });
      else res.send({ message: `No se pudo eliminar el cliente con id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({ message: "No se pudo eliminar el cliente con id=" + id });
    });
};

exports.deleteAll = (req, res) => {
  Cliente.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} clientes fueron eliminados correctamente.` }))
    .catch(err => {
      res.status(500).send({ message: err.message || "Ocurrió un error al eliminar todos los clientes." });
    });
};

exports.findAllStatus = (req, res) => {
  Cliente.findAll({ where: { status: true } })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({ message: err.message || "Ocurrió un error al recuperar clientes activos." });
    });
};

