const express = require("express");
const db = require("./utils/dbConnection");
const path = require("path");
const itemRoutes = require("./routes/itemRoutes");
const app = express();

//model
const Items = require("./models/items");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("/items", itemRoutes);
db.sync({ force: true })
  .then(() => {
    app.listen(3000, (err) => {
      console.log("server is listening on port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
