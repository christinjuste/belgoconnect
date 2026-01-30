// Page /discussions : messages fictifs

const messages = [
  {
    auteur: "Alice",
    texte: "Salut à tous ! Qui part en Erasmus cette année ?"
  },
  {
    auteur: "Mohamed",
    texte: "Des bons plans logement à Berlin ?"
  },
  {
    auteur: "Sophie",
    texte: "Quelqu’un connaît une bonne association belge à Paris ?"
  }
];

export default function Discussions() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4">
      <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-200 mb-8 text-center">Discussions</h1>
      <div className="max-w-xl mx-auto space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className="bg-white dark:bg-zinc-800 rounded-lg shadow p-4">
            <span className="font-semibold text-blue-900 dark:text-blue-200">{msg.auteur} :</span>
            <span className="ml-2 text-zinc-700 dark:text-zinc-300">{msg.texte}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
