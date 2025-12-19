const sequelize = require("./models");
const Restaurant = require("./models/Restaurant");

async function seed() {
  await sequelize.sync({ force: true }); // reset DB (sekali aja)

  await Restaurant.bulkCreate([
    { name: "Ayam Geprek", rating: 4.5, price: 2, distance: 1.2 },
    { name: "Bakso Pak Kumis", rating: 4.2, price: 3, distance: 2.5 },
    { name: "Sushi Mahal", rating: 4.8, price: 5, distance: 6 },

    { name: "Mie Ayam Pak Budi", rating: 4.3, price: 2, distance: 1.8 },
    { name: "Nasi Goreng Spesial", rating: 4.6, price: 3, distance: 2.0 },
    { name: "Seblak Jeletot", rating: 4.1, price: 1, distance: 0.9 },
    { name: "Burger Bros", rating: 4.4, price: 4, distance: 3.5 },
    { name: "Kopi Senja", rating: 4.7, price: 3, distance: 1.1 },
    { name: "Sate Madura", rating: 4.6, price: 2, distance: 2.2 },
    { name: "Ramen Ichiban", rating: 4.8, price: 5, distance: 4.8 }
  ]);

  console.log("✅ Data restoran berhasil ditambahkan (10 data)");
  process.exit();
}

seed();
