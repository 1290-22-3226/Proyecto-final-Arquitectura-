module.exports = (sequelize, Sequelize) => {
  const Vehiculo = sequelize.define("vehiculo", {
    placa: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    marca: {
      type: Sequelize.STRING
    },
    modelo: {
      type: Sequelize.STRING
    },
    color: {
      type: Sequelize.STRING
    }
  });

  return Vehiculo;
};
