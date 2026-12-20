import { useState } from "react";

import Accueil from "./page/Accueil";
import Catalogue from "./page/Catalogue";
import Contact from "./page/Contact";
import DetailArticle from "./page/DetailArticle";
import AjouterArticle from "./page/AjouterArticle";

import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

export default function App() {

  // Stocker la liste commune des articles
  // useState permet de modifier la liste quand on ajoute un article
  const [articles, setArticles] = useState([
    {
      id: 1,
      titre: "Ordinateur Portable Pro 14",
      categorie: "INFORMATIQUE",
      prix: 45000,
      description: "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement."
    },
    {
      id: 2,
      titre: "Écran IPS 27 pouces",
      categorie: "PÉRIPHÉRIQUES",
      prix: 1350000,
      description: "Écran IPS de 27 pouces offrant une image nette et confortable."
    },
    {
      id: 3,
      titre: "Clavier Mécanique Sans Fil",
      categorie: "ACCESSOIRES",
      prix: 450000,
      description: "Clavier mécanique sans fil adapté au travail et au confort de frappe."
    }
  ]);

  return (
    <BrowserRouter>

      {/* Conteneur principal : fond gris clair et hauteur minimale de l'écran */}
      <div className="min-h-screen bg-slate-50 text-slate-800">
        {/* Barre de navigation en haut du site */}
        <nav className="bg-slate-900 text-white shadow-md">
          {/* Centrer le contenu de la navigation */}
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            {/* Nom de l'application */}
            <div className="text-green-400 font-bold">
              MonApp
            </div>
            {/* Liens de navigation entre les pages */}
            <div className="flex gap-6">
              <Link to="/" className="hover:text-green-400 transition">Accueil</Link>
              <Link to="/catalogue" className="hover:text-green-400 transition">Catalogue</Link>
              <Link to="/contact" className="hover:text-green-400 transition">Contact</Link>
            </div>
          </div>
        </nav>

        {/* Zone principale où les pages vont s'afficher */}
        <main className="max-w-4xl mx-auto px-5 py-10">
          {/* Regrouper toutes les routes de l'application */}
          <Routes>
            {/* Page d'accueil */}
            <Route path="/" element={<Accueil />} />
            {/* Catalogue : on lui transmet la liste des articles */}
            <Route
              path="/catalogue"
              element={<Catalogue articles={articles} />}
            />
            {/* Page Contact */}
            <Route path="/contact" element={<Contact />} />
            {/* Page détail : on lui transmet la liste des articles */}
            <Route
              path="/detail-article/:id"
              element={<DetailArticle articles={articles} />}
            />
            {/* Page formulaire : on transmet la liste et sa fonction de modification */}
            <Route
              path="/ajouter-article"
              element={
                <AjouterArticle
                  articles={articles}
                  setArticles={setArticles}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}