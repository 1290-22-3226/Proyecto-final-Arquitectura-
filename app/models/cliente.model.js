module.exports = (sequelize, DataTypes) => {
  const Cliente = sequelize.define(
    "cliente",
    {
      nombre: {
        type: DataTypes.STRING,
        allowNull: false
      },
      apellido: {
        type: DataTypes.STRING,
        allowNull: true
      },
      direccion: {
        type: DataTypes.STRING,
        allowNull: true
      },
      correo: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isEmail: true
        }
      },
      telefono: {
        type: DataTypes.STRING,
        allowNull: true
      },
      ingreso: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }
    },
    {
      tableName: "clientes",
      timestamps: true
    }
  );

  return Cliente;
};


