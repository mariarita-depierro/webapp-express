import express from "express";
import {
  destroy,
  index,
  show,
  store,
  update,
} from "../controllers/bookController.js";

const router = express.Router();

// BASE URL /books

// INDEX - list of books (READ)
router.get("/", index);

// ------- SHOW - detail of a specific book (READ) --------
router.get("/:id", show);

// --------- STORE - create a new book (CREATE) ---------
router.post("/", store);

// ---------  UPDATE - modify a specific book (UPDATE) ----------

router.patch("/:id", update);

// -------- DESTROY - delete a specific book (DELETE) -----
router.delete("/:id", destroy);

export default router;
