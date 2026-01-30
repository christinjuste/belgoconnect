// Page /conseils : liste de conseils pratiques

// Données fictives : conseils pratiques sous forme d’objets
const conseils = [
  {
    titre: "Préparez vos documents",
    detail: "Vérifiez passeport, visa, et assurances avant de partir."
  },
  {
    titre: "Groupes étudiants",
    detail: "Rejoignez les groupes belges sur Facebook ou WhatsApp."
  },
  {
    titre: "Bourses et aides",
    detail: "Renseignez-vous sur les aides financières pour étudiants belges."
  },
  {
    titre: "Restez en contact",
    detail: "Gardez le lien avec famille et amis pour le moral."
  },
  {
    titre: "Culture locale",
    detail: "Participez à des événements pour rencontrer des locaux et d’autres étudiants."
  }
];

export default function Conseils() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4">
      <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-200 mb-8 text-center">Conseils pratiques</h1>
      <div className="max-w-xl mx-auto space-y-6">
        {conseils.map((conseil, idx) => (
          <div key={idx} className="bg-white dark:bg-zinc-800 rounded-lg shadow p-4">
            <h2 className="font-semibold text-blue-900 dark:text-blue-200 mb-1">{conseil.titre}</h2>
            <p className="text-zinc-700 dark:text-zinc-300">{conseil.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
