const { Sequelize } = require('sequelize');

const sequelize = new sequelize('postgres://postgres:admin@localhost:54321/practica4',
    {logging: false}
)

module.exports = sequelize
