import { useParams, Link } from "react-router-dom";

export default function DetailArticle({ articles }) {
  // Récupérer l'identifiant de l'article depuis l'URL
  const { id } = useParams();

  // Chercher l'article dans la liste reçue depuis App.jsx
  const article = articles.find((a) => a.id === Number(id));

  // Si l'article n'existe pas, afficher un message
  if (!article) {
    return <p>Article introuvable.</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-2xl mx-auto">

      <p className="text-green-600 text-xs font-semibold mb-2">
        {article.categorie}
      </p>

      <h1 className="text-2xl font-bold mb-3">
        {article.titre}
      </h1>

      <p className="text-green-600 text-xl font-bold mb-4">
        {article.prix.toLocaleString("fr-FR")} FCFA
      </p>

      <p className="text-slate-600 mb-6">
        {article.description}
      </p>

      <Link to="/catalogue" className="text-green-600">
        ← Retour au catalogue
      </Link>

    </div>
  );
}