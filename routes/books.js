import express from "express";
import prisma from "../lib/prismaClient.js";
// Utilities
import { isStringValid, sendError } from "../lib/utils.js";

const router = express.Router();

// BASE URL /books

// INDEX - list of books (READ)
router.get("/", async (req, res) => {
  const limit = req.query.limit;

  // SELECT id, title, author, price FROM book LIMIT 3
  const books = await prisma.book.findMany({
    select: {
      id: true,
      title: true,
      author: true,
      price: true,
    },
    take: limit ? Number(limit) : undefined,
  });
  res.json(books);
});

// ------- SHOW - detail of a specific book (READ) --------
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  // Validazione sul formato dell'ID
  // id deve essere un numero intero
  if (!Number.isInteger(id)) {
    // 400 Bad request
    return sendError(res, 400, "Invalid book id");
  }

  // SELECT * FROM book WHERE id = id
  const book = await prisma.book.findUnique({
    where: {
      id,
    },
    include: {
      category: true,
    },
    omit: {
      categoryId: true,
    },
  });

  // findUnique ritorna null se non trova nessun record nella tabella
  if (!book) {
    return sendError(res, 404, "Book Not Found");
  }

  res.json(book);
});

// --------- STORE - create a new book (CREATE) ---------
router.post("/", async (req, res) => {
  const { title, author, description, price, categoryId } = req.body;

  // Validazione campi obbligatori
  if (!isStringValid(title)) {
    return sendError(res, 400, "Error, the field title is required");
  }

  // Check the existence category id
  const category = await prisma.category.findUnique({
    where: {
      id: categoryId,
    },
  });

  if (!category) {
    return sendError(res, 400, "Category id not valid");
  }

  // INSERT INTO
  const newBook = await prisma.book.create({
    data: {
      title,
      author,
      description,
      price,
      categoryId,
    },
    select: {
      id: true,
    },
  });

  res.status(201).json(newBook);
});

// ---------  UPDATE - modify a specific book (UPDATE) ----------

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);

  const { title, author, description, price, categoryId } = req.body;

  // Check that the category exists
  if (categoryId !== undefined) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });
    if (!category) {
      return sendError(res, 400, "Invalid category id");
    }
  }

  const updatedBook = await prisma.book.update({
    where: {
      id,
    },
    data: {
      title,
      author,
      description,
      price,
      categoryId,
    },
  });
  res.json(updatedBook);
});

// -------- DESTROY - delete a specific book (DELETE) -----
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  // Check format of id
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Invalid book id");
  }

  // Check the existence of id
  const book = await prisma.book.findUnique({
    where: {
      id,
    },
  });

  if (!book) {
    return sendError(res, 404, "Book not found");
  }

  // Database Query
  await prisma.book.delete({
    where: {
      id,
    },
  });

  res.status(204);
});

export default router;
