import { Link } from "react-router-dom";

// Recevoir la liste des articles depuis App.jsx
function Catalogue({ articles }) {
  return (
    <div>

      {/* Titre du catalogue et bouton d'ajout */}
      <div className="flex items-center mb-6">

        <h1 className="text-2xl font-bold">
          Notre Catalogue
        </h1>

        {/* Ouvrir la page du formulaire */}
        <Link to="/ajouter-article"className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded-lg ml-auto transition">
          + Nouvel article
        </Link>

      </div>

      {/* Afficher les cartes des articles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-200"
          >

            {/* Afficher la catégorie */}
            <p className="inline-block text-green-600 text-xs mb-2 font-semibold bg-green-100 px-2 py-1 rounded">
              {article.categorie}
            </p>

            {/* Afficher le titre */}
            <h2 className="font-bold text-lg mb-2">
              {article.titre}
            </h2>

            {/* Afficher le prix */}
            <p className="text-green-600 font-bold mb-3">
              {article.prix.toLocaleString("fr-FR")} FCFA
            </p>

            {/* Ouvrir la page détail avec l'ID */}
            <Link
              to={`/detail-article/${article.id}`}
              className="bg-slate-900 hover:bg-green-700 text-white w-full py-2 rounded-lg mt-3 block text-center transition"
            >
              Voir les détails
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Catalogue;