const PACKS = [
  {
    nom: "Fiche Google",
    prix: "149 €",
    periode: "une fois",
    pour: "Pour repartir sur une fiche propre et complète.",
    inclus: [
      "Catégories, services et horaires remplis",
      "Description de votre activité rédigée",
      "Photos ajoutées et triées",
      "Lien et QR code pour demander des avis",
      "Affichette à imprimer avec votre QR code",
      "Message prêt à envoyer à vos clients",
      "Nom, adresse et téléphone vérifiés entre la fiche et le site",
      "Bilan avant / après",
    ],
  },
  {
    nom: "Local",
    prix: "99 €",
    periode: "/mois",
    pour: "Pour travailler votre visibilité dans votre ville.",
    inclus: [
      "Tout le pack Fiche Google",
      "1 nouvelle page par mois sur votre site",
      "1 publication par semaine sur votre fiche",
      "Suivi de votre position sur 10 recherches",
      "Alerte à chaque nouvel avis Google",
      "Horaires des jours fériés mis à jour",
      "Site surveillé jour et nuit, alerte en cas de panne",
      "Contrôle mensuel de la vitesse et des liens cassés",
      "Un bilan simple chaque mois",
    ],
  },
  {
    nom: "Local +",
    prix: "199 €",
    periode: "/mois",
    pour: "Pour couvrir plus de services et de villes.",
    inclus: [
      "Tout le pack Local",
      "3 nouvelles pages par mois au lieu d’une",
      "2 publications par semaine au lieu d’une",
      "Suivi de 30 recherches au lieu de 10",
      "Réponses à vos avis Google",
      "Carte de votre position, quartier par quartier",
      "Suivi de 3 concurrents",
      "Inscription dans les annuaires utiles",
      "Nouvelles idées de pages selon les recherches de vos clients",
    ],
  },
];

export const whatsapp = (texte: string) => `https://wa.me/33764136623?text=${encodeURIComponent(texte)}`;

/** Les 3 packs, affichés sur l'accueil et sur /referencement : un seul endroit où changer les prix. */
export function PacksReferencement() {
  return (
    <>
      <section aria-label="Les packs" className="grid md:grid-cols-3 gap-6">
        {PACKS.map((p) => (
          <article key={p.nom} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:p-8">
            <h3 className="text-xl font-bold">{p.nom}</h3>
            <p className="mt-3">
              <span className="text-4xl font-bold text-accent-lime">{p.prix}</span>{" "}
              <span className="text-text-secondary">{p.periode}</span>
            </p>
            <p className="text-text-secondary text-sm mt-3">{p.pour}</p>
            <ul className="space-y-3 text-sm mt-6 mb-8">
              {p.inclus.map((x) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden="true" className="text-accent-lime font-bold">✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsapp(`Bonjour Novaly Agency, je suis intéressé par le pack référencement ${p.nom}.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Demander le pack ${p.nom} sur WhatsApp`}
              className="mt-auto rounded-xl border border-accent-lime/20 bg-accent-lime/10 px-4 py-3 text-center font-semibold text-accent-lime hover:underline"
            >
              Demander ce pack
            </a>
          </article>
        ))}
      </section>

      <p className="text-center text-text-secondary text-sm mt-6">
        Packs mensuels : 3 mois minimum, puis arrêt quand vous voulez. Aucune place sur Google n’est garantie.
      </p>
    </>
  );
}
