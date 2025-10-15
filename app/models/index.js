const dbConfig = require("../config/db.config.js");
const { Sequelize, DataTypes } = require("sequelize");

// Conexión a la base de datos
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: dbConfig.dialectOptions,
  pool: dbConfig.pool,
  logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Modelos
db.Cliente = require("./cliente.model.js")(sequelize, DataTypes);
db.Vehiculo = require("./vehiculo.model.js")(sequelize, DataTypes);
db.Parqueo = require("./parqueo.model.js")(sequelize, DataTypes);
db.Reserva = require("./reserva.model.js")(sequelize, DataTypes);
db.Notificacion = require("./notificacion.model.js")(sequelize, DataTypes);

// Relaciones (solo cliente y vehiculos por ahora)
db.Cliente.hasMany(db.Vehiculo, { foreignKey: "clienteId", as: "vehiculos" });
db.Vehiculo.belongsTo(db.Cliente, { foreignKey: "clienteId", as: "cliente" });

module.exports = db;

