const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());

// FRONTEND CONNECT
app.use(express.static(path.join(__dirname, "../frontend")));

const FILE = path.join(__dirname, "data.json");

// READ DATA
function readData() {
  return JSON.parse(fs.readFileSync(FILE));
}

// WRITE DATA
function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// REGISTER
app.post("/register", (req, res) => {
  const data = readData();

  data.users.push(req.body);

  writeData(data);

  res.json({ success: true });
});

// LOGIN
app.post("/login", (req, res) => {
  const data = readData();

  const user = data.users.find(
    u =>
      u.username === req.body.username &&
      u.password === req.body.password
  );

  if (user) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// ADD RESOURCE
app.post("/resources", (req, res) => {
  const data = readData();

  data.resources.push(req.body);

  writeData(data);

  res.json({ success: true });
});

// GET RESOURCES
app.get("/resources", (req, res) => {
  const data = readData();

  res.json(data.resources);
});

// DELETE RESOURCE
app.delete("/resources/:id", (req, res) => {
  const data = readData();

  data.resources.splice(req.params.id, 1);

  writeData(data);

  res.json({ success: true });
});

// START SERVER
app.listen(3000, () => {
  console.log("🔥 Server running on http://localhost:3000");
});