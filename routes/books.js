import express from "express";

const router = express.Router();

// BASE URL /books

// INDEX - list of books (READ)
router.get("/", (req, res) => {
  res.send("List of books");
});

// ------- SHOW - detail of a specific book (READ) --------
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  res.send(`Detail of book with id: ${id}`);
});

// --------- STORE - create a new book (CREATE) ---------
router.post("/", (req, res) => {
  const body = req.body;
  console.log(body);

  res.send("New Book created");
});

// ---------  UPDATE - modify a specific book (UPDATE) ----------

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  res.send(`Updating book with id: ${id}`);
});

// -------- DESTROY - delete a specific book (DELETE) -----
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  res.send(`Book with ID ${id} deleted`);
});

export default router;
