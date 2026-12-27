import Link from "next/link";

export const metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente des prestations web de Novaly Agency.",
  alternates: { canonical: "/cgv" },
};

export default function ConditionsVente() {
  return (
    <div className="min-h-screen bg-dark-950 text-gray-300">
      <div className="max-w-3xl break-words mx-auto px-6 py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-accent-lime hover:underline text-sm mb-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          Retour à l&apos;accueil
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-10">
          Conditions générales de vente
        </h1>

        <div className="space-y-8 leading-relaxed text-sm sm:text-base">
          <p>Novaly Agency · Version du 27 décembre 2026<br /><a className="text-accent-lime hover:underline" href="mailto:support@novalyagency.com">support@novalyagency.com</a> · <a className="text-accent-lime hover:underline" href="tel:+33764136623">07 64 13 66 23</a> · <a className="text-accent-lime hover:underline" href="https://wa.me/33764136623">WhatsApp</a><br /><Link className="underline" href="/mentions-legales">Mentions légales</Link></p>
          <h2 className="text-xl text-white font-semibold">1. Prestataire et clients</h2>
          <p>Novaly Agency, dont les coordonnées figurent en tête de ce document, crée des sites vitrines et des boutiques en ligne et propose des prestations d’hébergement, de maintenance et de référencement. Les présentes conditions s’appliquent aux professionnels et aux consommateurs. Les dispositions légales impératives priment sur toute stipulation contraire.</p>
          <h2 className="text-xl text-white font-semibold">2. Du premier échange à la commande</h2>
          <p>La demande de maquette, sa consultation et le premier échange sont gratuits et sans engagement. Avant toute commande, Novaly transmet au client une offre écrite précisant les pages, fonctionnalités, contenus attendus, livrables, délais, prix, taxes, services récurrents et modalités de paiement, ainsi que les présentes conditions et le formulaire de rétractation applicable. Le client peut signaler toute erreur avant de confirmer.</p>
          <p>La commande payante est formée par l’acceptation expresse de l’offre et des CGV, avec reconnaissance de l’obligation de payer. Novaly adresse une confirmation sur support durable, par exemple par courriel, avant le début de la prestation. Les conditions particulières acceptées prévalent sur les conditions générales. Tout supplément nécessite un accord préalable sur son prix et son délai.</p>
          <h2 className="text-xl text-white font-semibold">3. Prix et règlement</h2>
          <p>Les prix sont en euros. L’offre indique le montant total à payer, toutes taxes comprises pour les consommateurs, les frais éventuels, les échéances et les moyens de paiement acceptés. Le prix d’une boutique, des options et du référencement dépend du périmètre accepté. Aucune option payante n’est ajoutée par défaut.</p>
          <p><strong className="text-white">Paiement avant mise en ligne.</strong> Sous réserve des délais légaux d’encaissement, Novaly encaisse le prix intégral avant la mise en ligne pour une commande au comptant. Pour la formule mensuelle, la première mensualité est encaissée avant la mise en ligne, puis les suivantes aux dates indiquées dans l’échéancier. La formule prend fin automatiquement après la douzième mensualité, sans reconduction ni démarche de résiliation. Le renouvellement éventuel de l’hébergement et du domaine est distinct (article 6).</p>
          <p><strong className="text-white">Clients professionnels uniquement.</strong> Sauf disposition particulière convenue dans les limites légales, paiement aux échéances indiquées sur la facture conformément au calendrier convenu, sans escompte pour paiement anticipé. Aucun rabais automatique. Dès le lendemain de l’échéance, sans rappel, les sommes impayées portent intérêt au taux de refinancement de la BCE en vigueur au 1er janvier ou au 1er juillet du semestre concerné, majoré de dix points de pourcentage. Une indemnité forfaitaire de 40 € par facture en retard est due pour frais de recouvrement, sauf exception légale. Si les frais sont supérieurs, une indemnisation complémentaire peut être demandée sur justificatifs.</p>
          <h2 className="text-xl text-white font-semibold">4. Contenus, réalisation et livraison</h2>
          <p>Le client transmet les éléments convenus : textes, images, logo, accès et, pour une boutique, données produits et informations nécessaires aux paiements et à la livraison. Il s’assure de disposer des droits requis. Novaly signale les éléments manquants et confirme par écrit la date de départ et l’échéance de livraison.</p>
          <p>Pour les offres garanties en 72 heures, le délai court dès réception des éléments complets, sous réserve que la prestation puisse légalement commencer. Pour un consommateur qui ne demande pas de démarrage anticipé, la réalisation commence à l’expiration du délai de rétractation. La livraison comprend la mise en ligne si elle est prévue dans l’offre. Le client reçoit le lien et les accès convenus.</p>
          <p>La formule vitrine présentée sur le site comprend une série de modifications après livraison. La correction des défauts de conformité ne consomme pas cette révision. Une extension du projet fait l’objet d’une offre distincte.</p>
          <h2 className="text-xl text-white font-semibold">5. Garanties commerciales et recours</h2>
          <p><strong className="text-white">Satisfait ou remboursé.</strong> Pour les offres bénéficiant de cette garantie, si le résultat ne satisfait pas le client, celui-ci peut demander sans justification le remboursement intégral des sommes versées pour la prestation pendant les 7 jours calendaires suivant la livraison. Le premier jour est le lendemain de la livraison. La date d’envoi de la demande fait foi.</p>
          <p><strong className="text-white">Livraison en 72 heures ou remboursement.</strong> Pour les offres assorties de cette garantie, si Novaly ne respecte pas le délai garanti, le client peut obtenir le remboursement intégral des sommes versées pour la prestation. La limite de 7 jours prévue pour la satisfaction ne s’applique pas à cette garantie distincte.</p>
          <p><strong className="text-white">Pour les deux garanties.</strong> La demande peut être adressée à support@novalyagency.com avec la référence de commande. Ces engagements ne limitent ni le droit de rétractation ni les recours légaux en cas de retard, de défaut ou d’inexécution.</p>
          <h2 className="text-xl text-white font-semibold">6. Hébergement, domaine et renouvellement</h2>
          <p>Pour les offres concernées, la première année d’hébergement et de nom de domaine est incluse. Si le client choisit de maintenir ces services chez Novaly après la première année, le tarif affiché est de 80 € par an pour l’ensemble. Il ne s’agit pas d’une prolongation des mensualités de création du site. L’offre identifie le titulaire du domaine, les dates de couverture, les modalités de renouvellement, les prestations de maintenance comprises et les conditions de transfert. Avant l’échéance, le client est informé des conséquences d’un non-renouvellement, notamment l’interruption du site et le risque de perte du domaine à expiration.</p>
          <h2 className="text-xl text-white font-semibold">7. Propriété et accès</h2>
          <p>Le client conserve ses droits sur les éléments fournis. La présentation gratuite d’une maquette n’emporte pas cession de droits. Après encaissement intégral du prix de création du site, Novaly remet au client le code source de son site. Pour la formule mensuelle, la remise intervient après encaissement de la douzième mensualité. Elle n’est pas conditionnée au renouvellement de l’hébergement. Les identifiants confidentiels de Novaly et les clés privées ne sont pas inclus. La remise du code ne vaut pas, à elle seule, cession de tous les droits d’auteur.</p>
          <p>Avant commande, l’offre précise les fichiers et accès remis, les conditions d’utilisation des créations, les licences de tiers et les éventuels coûts associés. Toute cession précise séparément les droits concernés, leur destination, leur étendue, le territoire et la durée. Les outils tiers restent soumis à leurs licences.</p>
          <h2 className="text-xl text-white font-semibold">8. Droit de rétractation</h2>
          <p>Pour une prestation de services conclue à distance ou hors établissement, le consommateur dispose en principe de 14 jours pour se rétracter sans motif. Le décompte commence le lendemain de la conclusion du contrat. Si le dernier jour tombe un samedi, un dimanche ou un jour férié ou chômé, le délai est prolongé jusqu’au premier jour ouvrable suivant.</p>
          <p>Avant l’expiration du délai, le client envoie le formulaire ci-dessous ou toute déclaration non ambiguë à support@novalyagency.com ou à l’adresse postale indiquée sur le contrat. Il peut aussi utiliser la fonctionnalité de rétractation en ligne lorsque celle-ci est requise. Novaly rembourse les sommes dues dans les 14 jours suivant la notification, par le même moyen de paiement, sauf accord exprès pour un autre moyen sans frais.</p>
          <p>Si le client demande expressément que le service commence avant la fin du délai, puis se rétracte, il ne doit que la part proportionnelle du service réalisé lorsque les conditions légales d’information et de demande préalable sont réunies. En cas de contrat hors établissement, la demande est recueillie sur support durable. Pour une prestation de services payante, la perte du droit n’intervient qu’après exécution complète, avec accord préalable exprès et reconnaissance préalable de cette perte. La seule personnalisation du site ne vaut pas renonciation.</p>
          <p>Ces protections s’étendent notamment aux professionnels employant au plus cinq salariés, pour les contrats conclus hors établissement dont l’objet n’entre pas dans le champ de leur activité principale, dans les conditions de l’article L. 221-3 du Code de la consommation.</p>
          <h2 className="text-xl text-white font-semibold">9. Données et référencement</h2>
          <p>Novaly utilise les données nécessaires au suivi de la commande et à la facturation. Si Novaly traite des données pour le compte du client, les parties précisent leurs obligations dans une annexe de sous-traitance avant tout traitement. Les actions de référencement prévues dans l’offre ne garantissent pas un classement, un trafic ou un chiffre d’affaires déterminé.</p>
          <p><strong className="text-white">Packs de référencement mensuels.</strong> Sauf mention contraire dans l’offre acceptée, ils sont conclus pour une durée minimale de 3 mois, payable chaque mois, puis se poursuivent de mois en mois. Après cette durée minimale, le client peut les arrêter à tout moment, sans frais ni justification, par e-mail à support@novalyagency.com. L’arrêt prend effet à la fin du mois déjà payé. Le droit de rétractation prévu à l’article 8 reste applicable. Le pack « Fiche Google » est une prestation unique, sans abonnement.</p>
          <h2 className="text-xl text-white font-semibold">10. Réclamations et litiges</h2>
          <p>Toute réclamation peut être adressée à support@novalyagency.com. Après une réclamation écrite préalable restée sans solution satisfaisante, le consommateur peut saisir gratuitement le médiateur de la consommation compétent dans un délai d’un an à compter de sa réclamation écrite. Le recours au juge reste possible. Le droit français s’applique sous réserve des protections impératives du consommateur. Les juridictions compétentes sont déterminées par la loi.</p>
          <h2 className="text-xl text-white font-semibold">Formulaire type de rétractation — services</h2>
          <p>À compléter et à renvoyer uniquement si vous souhaitez vous rétracter du contrat.</p>
          <p>À l’attention de Novaly Agency — support@novalyagency.com</p>
          <p>Je/Nous vous notifie/notifions par la présente ma/notre rétractation du contrat portant sur la prestation de services ci-dessous :</p>
          <p>Prestation :</p>
          <p>Commandée le :</p>
          <p>Nom du ou des consommateurs :</p>
          <p>Adresse du ou des consommateurs :</p>
          <p>Date :</p>
          <p>Signature du ou des consommateurs (uniquement en cas de notification sur papier) :</p>
          <p>Rayez les mentions inutiles.</p>
        </div>
      </div>
    </div>
  );
}
