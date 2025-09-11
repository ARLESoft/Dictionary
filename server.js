import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Initialise Gemini avec ta clé API
const genAI = new GoogleGenerativeAI("AIzaSyCdnhoa7XVvrOKsh-gdU62lSHD-WbrELz4");

// Route de recherche
app.post("/search", async (req, res) => {
  const { word } = req.body;

  if (!word || word.trim() === "") {
    return res.status(400).json({ error: "Veuillez fournir un mot !" });
  }

  try {
    // Utilisation de Gemini pour générer une définition
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Donne-moi une définition claire et simple du mot suivant : ${word}`;

    const result = await model.generateContent(prompt);
    const definition = result.response.text();

    res.json({ definition });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la récupération de la définition." });
  }
});

// Lancement du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
