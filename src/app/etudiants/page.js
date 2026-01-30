// Page /etudiants : liste de profils fictifs

// Données fictives : profils étudiants sous forme d’objets
const profils = [
  {
    nom: "Alice Dupont",
    pays: "Belgique",
    etudes: "Ingénierie",
    description: "Passionnée par la tech, adore voyager et rencontrer d’autres étudiants."
  },
  {
    nom: "Mohamed El Hadi",
    pays: "Allemagne",
    etudes: "Médecine",
    description: "Aime partager des conseils pour réussir ses études à l’étranger."
  },
  {
    nom: "Sophie Van Damme",
    pays: "France",
    etudes: "Droit",
    description: "Belge expatriée, toujours prête à aider les nouveaux arrivants."
  },
  {
    nom: "Lucas Martin",
    pays: "Canada",
    etudes: "Informatique",
    description: "Fan de hockey, il aide les nouveaux à s’intégrer à Montréal."
  }
];

export default function Etudiants() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-blue-950 dark:via-black dark:to-blue-900 py-12 px-4">
      <h1 className="text-4xl font-extrabold text-blue-900 dark:text-blue-200 mb-10 text-center tracking-tight">Profils d’étudiants</h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {profils.map((profil, idx) => (
          <div
            key={idx}
            className="group bg-white dark:bg-zinc-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-8 flex flex-col items-center border border-blue-100 dark:border-blue-900 hover:-translate-y-1 hover:scale-[1.03]"
          >
            {/* Avatar étudiant stylisé */}
            <div className="w-20 h-20 mb-4 rounded-full bg-gradient-to-tr from-blue-400 via-blue-600 to-blue-900 dark:from-blue-900 dark:via-blue-700 dark:to-blue-400 flex items-center justify-center shadow-lg">
              <span className="text-3xl font-extrabold text-white drop-shadow-lg">{profil.nom[0]}</span>
            </div>
            <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-200 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">{profil.nom}</h2>
            <p className="text-base text-blue-700 dark:text-blue-300 mb-2 font-medium">{profil.pays} • {profil.etudes}</p>
            <p className="text-zinc-600 dark:text-zinc-300 text-center italic">{profil.description}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-zinc-500 dark:text-zinc-400 text-sm">Plateforme fictive pour étudiants belges à l’étranger.</p>
    </div>
  );
}
