const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');

const User = require('./user')(sequelize, DataTypes);
const Patient = require('./patient')(sequelize, DataTypes);
const Doctor = require('./doctor')(sequelize, DataTypes);
const Mapping = require('./mapping')(sequelize, DataTypes);

// Relations
User.hasMany(Patient, { foreignKey: 'userId' });
Patient.belongsTo(User, { foreignKey: 'userId' });

Patient.belongsToMany(Doctor, { through: Mapping, foreignKey: 'patientId' });
Doctor.belongsToMany(Patient, { through: Mapping, foreignKey: 'doctorId' });

module.exports = { sequelize, User, Patient, Doctor, Mapping };
