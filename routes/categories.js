import express from "express";
import prisma from "../lib/prismaClient.js";

const router = express.Router();

// /categories

//Index
router.get("/", async (req, res) => {
  // SELECT id, name
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  res.json(categories);
});

export default router;
