const Sequelize = require("sequelize");

const sequelize = new Sequelize("usersDb", "root", "database", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("connection to the database has been connected");
  } catch (err) {
    console.log(err);
  }
})();

module.exports = sequelize;
