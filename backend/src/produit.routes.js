const express = require("express");
const multer = require("multer");
const prisma = require("./prisma");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// UPLOAD image produit
router.post("/upload", upload.single("image"), (req, res) => {
  const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

// GET tous les produits
router.get("/", async (req, res) => {
  try {
    const produits = await prisma.produit.findMany();
    res.json(produits);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur récupération produits" });
  }
});

// POST ajouter un produit
router.post("/", async (req, res) => {
  try {
    const { nom, prix, description, stock, image } = req.body;

    const produit = await prisma.produit.create({
      data: {
        nom,
        prix: Number(prix),
        description: description || "Aucune description",
        stock: Number(stock) || 0,
        image,
      },
    });

    res.status(201).json(produit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur ajout produit" });
  }
});

// UPDATE produit
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nom, prix, description, stock, image } = req.body;

    const produit = await prisma.produit.update({
      where: { id },
      data: {
        nom,
        prix: Number(prix),
        description: description || "Aucune description",
        stock: Number(stock) || 0,
        image,
      },
    });

    res.json(produit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur modification produit" });
  }
});

// DELETE produit
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.produit.delete({
      where: { id },
    });

    res.json({ message: "Produit supprimé" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur suppression produit" });
  }
});

module.exports = router;