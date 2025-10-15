module.exports = (sequelize, Sequelize) => {
  const Notificacion = sequelize.define("notificacion", {
    mensaje: {
      type: Sequelize.STRING
    },
    tipo: {
      type: Sequelize.ENUM('push', 'sms', 'whatsapp', 'email')
    },
    estado_envio: {
      type: Sequelize.ENUM('pendiente', 'enviado', 'fallido'),
      defaultValue: 'pendiente'
    }
  });

  return Notificacion;
};
