import express from "express";
import booksRouter from "./routes/books.js";

// --- SETUP ----
const app = express();
const port = process.env.SERVER_PORT || 3000;

// Middleware di setup
app.use(express.json()); // Abilitazione del body

// ---- ROUTES -----
// Home
app.get("/", (req, res) => {
  res.send("Our Library API Homepage");
});

app.use("/books", booksRouter);

// Server start
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`),
);
