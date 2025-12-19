const express = require("express");
const path = require("path");
const sequelize = require("./models");
const Restaurant = require("./models/Restaurant");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===== HOME =====
app.get("/", (req, res) => {
  res.render("home");
});

// ===== REKOMENDASI + TENTANG =====
app.get("/rekomendasi", async (req, res) => {
  const restaurants = await Restaurant.findAll();

  const hasil = restaurants
    .map(r => ({
      ...r.dataValues,
      score: Restaurant.calculateScore(r)
    }))
    .sort((a, b) => b.score - a.score);

  res.render("index", { restaurants: hasil });
});

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});


