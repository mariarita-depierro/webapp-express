import express from "express";
import booksRouter from "./routes/books.js";
import errorsHandler from "./middlewares/errorsHandler.js";
import notFound from "./middlewares/notFound.js";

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

// Operations CRUD for books
app.use("/books", booksRouter);

// Middlewares
app.use(errorsHandler);
app.use(notFound);

// Server start
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`),
);
