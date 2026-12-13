// Import prisma client
import prisma from "../lib/prismaClient.js";

// Import book seed data
import { categoriesNames, booksCatalog } from "../lib/booksSeed.js";

async function main() {
  console.log("Seeding started");

  // Rimozione dati precedenti (prima Book, poi Category per la foreign key)
  await prisma.book.deleteMany();
  await prisma.category.deleteMany();

  // Reset ID
  await prisma.$executeRawUnsafe("ALTER TABLE `Book` AUTO_INCREMENT = 1;");
  await prisma.$executeRawUnsafe("ALTER TABLE `Category` AUTO_INCREMENT = 1;");

  // Inserimento categorie
  await prisma.category.createMany({
    data: categoriesNames,
  });

  const categories = await prisma.category.findMany();
  const categoryIdByName = new Map(categories.map((cat) => [cat.name, cat.id]));

  // Preparazione e inserimento dei libri
  const booksToInsert = booksCatalog.map(({ category, ...book }) => {
    const categoryId = categoryIdByName.get(category);
    if (!categoryId) {
      throw new Error(`Categoria non trovata: ${category}`);
    }
    return {
      ...book,
      categoryId,
    };
  });

  await prisma.book.createMany({
    data: booksToInsert,
  });

  console.log(
    `Seed completato: ${categories.length} categorie e ${booksToInsert.length} libri inseriti.`,
  );
}

main()
  .catch((e) => {
    console.error("Errore durante il seed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
