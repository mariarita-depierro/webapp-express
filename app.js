import express from "express";

// --- SETUP ----
const app = express();
const port = process.env.SERVER_PORT || 3000;

// Middleware di setup

// Routes
app.get("/", (req, res) => {
  res.send("Our Library API Homepage");
});

// Server start
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`),
);
