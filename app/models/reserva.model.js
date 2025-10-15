module.exports = (sequelize, Sequelize) => {
  const Reserva = sequelize.define("reserva", {
    fecha_reserva: {
      type: Sequelize.DATE,
      allowNull: false
    },
    tiempo_reserva: {
      type: Sequelize.INTEGER, // minutos u horas
      allowNull: false
    },
    estado: {
      type: Sequelize.ENUM('activa', 'expirada', 'cancelada'),
      defaultValue: 'activa'
    }
  });

  return Reserva;
};
