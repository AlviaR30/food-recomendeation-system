const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const Restaurant = sequelize.define("Restaurant", {
  name: DataTypes.STRING,
  rating: DataTypes.FLOAT,
  price: DataTypes.INTEGER,
  distance: DataTypes.FLOAT
});

// ===== LOGIC REKOMENDASI =====
Restaurant.calculateScore = (r) => {
  return (r.rating * 2) - r.price - (r.distance * 0.5);
};

module.exports = Restaurant;
