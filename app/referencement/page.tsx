import type { Metadata } from "next";
import Link from "next/link";
import { FooterSection } from "@/components/FooterSection";
import { PacksReferencement, whatsapp } from "@/components/PacksReferencement";

export const metadata: Metadata = {
  title: "Référencement local : 3 packs, tarifs clairs",
  description:
    "Fiche Google à 149 € une fois, ou suivi mensuel dès 99 €/mois : nouvelles pages, publications et bilan chaque mois. 3 mois minimum.",
  alternates: { canonical: "/referencement" },
};

const QUESTIONS = [
  {
    q: "Le référencement n’est pas déjà compris dans le site ?",
    r: "Les bases, oui : titres, structure, vitesse, version mobile. Les packs sont un travail en plus, sur votre fiche Google et sur de nouvelles pages.",
  },
  {
    q: "Vous garantissez la première place ?",
    r: "Non, personne ne peut la garantir. On s’engage sur le travail fait, et avec un pack mensuel vous le voyez dans votre bilan.",
  },
  {
    q: "Au bout de combien de temps on voit un résultat ?",
    r: "Souvent plusieurs mois. Cela dépend de votre ville, de votre métier et de vos concurrents.",
  },
  {
    q: "Je peux arrêter quand je veux ?",
    r: "Les packs mensuels durent 3 mois minimum. Ensuite, un simple e-mail suffit : le pack s’arrête à la fin du mois déjà payé.",
  },
  {
    q: "Et si mon site n’a pas été fait par Novaly ?",
    r: "Le pack Fiche Google ne dépend pas de votre site. Pour les packs mensuels, on regarde d’abord si on peut y ajouter des pages.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-dark-950 text-text-primary">
      <main className="max-w-6xl mx-auto px-6 pt-6 pb-20">
        <Link href="/" className="text-text-secondary text-sm hover:text-accent-lime">← Novaly Agency</Link>

        <header className="text-center max-w-2xl mx-auto pt-14 pb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Être mieux trouvé sur Google, <span className="text-accent-lime">près de chez vous</span>
          </h1>
          <p className="text-lg text-text-secondary">
            Trois packs en option, avec ou sans abonnement. Vous savez ce qui est fait et combien ça coûte.
          </p>
        </header>

        <PacksReferencement />

        <section className="max-w-3xl mx-auto mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Avant de choisir</h2>
          <dl className="space-y-6">
            {QUESTIONS.map(({ q, r }) => (
              <div key={q} className="border-t border-white/10 pt-6">
                <dt className="font-semibold">{q}</dt>
                <dd className="text-text-secondary mt-2 leading-relaxed">{r}</dd>
              </div>
            ))}
          </dl>
          <p className="text-text-secondary mt-10">
            Vous hésitez ?{" "}
            <a
              href={whatsapp("Bonjour Novaly Agency, j’hésite entre vos packs référencement.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-lime underline"
            >
              Écrivez-nous sur WhatsApp
            </a>
            , on vous dit franchement lequel suffit. Les conditions sont dans nos{" "}
            <Link href="/cgv" className="text-accent-lime underline">CGV</Link>.
          </p>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
