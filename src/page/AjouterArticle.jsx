import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AjouterArticle({ articles, setArticles }) {
  const navigate = useNavigate();

  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("INFORMATIQUE");
  const [prix, setPrix] = useState("");
  const [description, setDescription] = useState("");

  function enregistrerArticle(e) {
    e.preventDefault();

    const nouvelArticle = {
      id: Date.now(),
      titre: titre,
      categorie: categorie,
      prix: Number(prix),
      description: description
    };

    setArticles([...articles, nouvelArticle]);

    navigate("/catalogue");
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h1 className="text-xl font-bold mb-5">
        Ajouter un nouvel article
      </h1>

      <form onSubmit={enregistrerArticle}>
        <label className="block text-sm mb-2">Nom de l'article</label>
        <input
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)} placeholder="Ex:Souris"
          className="w-full border border-slate-300 rounded-lg p-2 mb-4 hover:border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition"
          required
        />

        <label className="block text-sm mb-2">Catégorie</label>
        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
          className="w-full border border-slate-300 rounded-lg p-2 mb-4 hover:border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition"
        >
          <option value="INFORMATIQUE">Informatique</option>
          <option value="PÉRIPHÉRIQUES">Périphériques</option>
          <option value="ACCESSOIRES">Accessoires</option>
        </select>

        <label className="block text-sm mb-2">Prix (FCFA)</label>
        <input
          type="number"
          value={prix}
          onChange={(e) => setPrix(e.target.value)} placeholder="Ex: 15000"
          className="w-full border border-slate-300 rounded-lg p-2 mb-4 hover:border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition"
          required
        />

        <label className="block text-sm mb-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)} placeholder="Caractéristiques principales..."
          className="w-full border border-slate-300 rounded-lg p-2 mb-4 hover:border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition"
          rows="4"
          required
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/catalogue")}
            className="text-slate-600"
          >
            Annuler
          </button>

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
          >
            Enregistrer l'article
          </button>
        </div>
      </form>
    </div>
  );
}

export default AjouterArticle;