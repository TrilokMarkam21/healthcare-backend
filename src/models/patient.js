module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Patient', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    age: { type: DataTypes.INTEGER },
    gender: { type: DataTypes.STRING },
    userId: { type: DataTypes.INTEGER, allowNull: false } // owner
  }, { tableName: 'patients', timestamps: true });
};
