module.exports = (sequelize, Sequelize) => {
  const Parqueo = sequelize.define("parqueo", {
    numero_espacio: {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true
    },
    ocupado: {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    },
    reservado: {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    }
  });

  return Parqueo;
};
