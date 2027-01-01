
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Sikandar AI!");
});

app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  res.json({
    reply: "Hello! I am Sikandar AI. You said: " + message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Sikandar AI is running!");
});

