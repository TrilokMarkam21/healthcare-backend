module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Doctor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    specialization: { type: DataTypes.STRING }
  }, { tableName: 'doctors', timestamps: true });
};
