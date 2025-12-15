import Expandable from "@/layouts/components/Expandable";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";

const FAQs = () => {
  const faqs = [
    {
      title: "Comment fonctionne l'achat groupé ?",
      content: "L'achat groupé permet à plusieurs personnes de se regrouper pour acheter un produit à un prix réduit. Chaque deal indique un objectif minimum de participants. Une fois cet objectif atteint, le deal est validé et tous les participants bénéficient du prix groupé. Si l'objectif n'est pas atteint avant la date limite, le deal est annulé et tous les participants sont remboursés."
    },
    {
      title: "Comment m'inscrire sur la plateforme ?",
      content: "Cliquez sur le bouton 'S'inscrire' en haut de la page et remplissez le formulaire avec vos informations (nom, email, mot de passe). Vous recevrez un email de confirmation. Une fois votre compte activé, vous pourrez participer aux deals."
    },
    {
      title: "Que se passe-t-il si l'objectif n'est pas atteint ?",
      content: "Si le nombre minimum de participants n'est pas atteint avant la date limite du deal, celui-ci est automatiquement annulé. Tous les participants sont remboursés intégralement sous 24 à 48 heures sur leur moyen de paiement initial."
    },
    {
      title: "Puis-je annuler ma participation à un deal ?",
      content: "Oui, vous pouvez annuler votre participation tant que le deal n'a pas été validé (c'est-à-dire avant que l'objectif minimum soit atteint). Une fois le deal confirmé, l'annulation n'est plus possible car la commande est déjà en cours de traitement."
    },
    {
      title: "Quels modes de paiement acceptez-vous ?",
      content: "Nous acceptons plusieurs modes de paiement : Mobile Money (Orange Money, MTN Mobile Money), cartes bancaires (Visa, Mastercard), et paiement à la livraison dans certaines zones. Le paiement est sécurisé et vos informations bancaires sont protégées."
    },
    {
      title: "Quels sont les délais de livraison ?",
      content: "Les délais de livraison varient selon votre localisation et le type de produit. En général, comptez entre 3 et 7 jours ouvrables après la validation du deal. Vous recevrez une notification par email et SMS avec les détails de livraison."
    },
    {
      title: "Dans quelles zones livrez-vous ?",
      content: "Nous livrons actuellement dans les principales villes du Cameroun : Yaoundé, Douala, Bafoussam, Garoua, Maroua, Bamenda, Bertoua, et d'autres villes. Les frais de livraison varient selon votre localisation. Consultez notre page de livraison pour vérifier si votre zone est couverte."
    },
    {
      title: "Les frais de livraison sont-ils inclus dans le prix ?",
      content: "Non, les frais de livraison sont calculés séparément en fonction de votre adresse lors de la finalisation de votre commande. Ils sont clairement affichés avant le paiement. Pour certains deals, la livraison peut être gratuite à partir d'un certain montant."
    },
    {
      title: "Comment sont garantis la qualité et la fraîcheur des produits ?",
      content: "Nous travaillons uniquement avec des producteurs et fournisseurs certifiés et de confiance. Les produits sont commandés une fois le deal validé et préparés juste avant la livraison pour garantir leur fraîcheur. Chaque produit est soigneusement contrôlé avant l'expédition."
    },
    {
      title: "Que faire si je reçois un produit défectueux ou non conforme ?",
      content: "Si vous recevez un produit défectueux, endommagé ou non conforme, contactez-nous immédiatement (dans les 48h suivant la réception) via notre formulaire de contact ou par email. Nous vous proposerons un remplacement ou un remboursement selon la situation."
    },
    {
      title: "Puis-je modifier mon adresse de livraison après avoir passé commande ?",
      content: "Vous pouvez modifier votre adresse de livraison tant que le deal n'a pas été validé et que la préparation de commande n'a pas commencé. Connectez-vous à votre compte et accédez à vos commandes pour effectuer la modification. Si le deal est déjà validé, contactez notre service client."
    },
    {
      title: "Comment suivre l'état de ma commande ?",
      content: "Une fois connecté à votre compte, accédez à la section 'Mes commandes' pour suivre l'état de vos deals en temps réel. Vous verrez le nombre de participants actuels, le temps restant, et le statut de livraison une fois le deal validé. Vous recevrez également des notifications par email."
    },
    {
      title: "Y a-t-il un montant minimum de commande ?",
      content: "Non, il n'y a pas de montant minimum de commande. Vous pouvez participer à un seul deal si vous le souhaitez. Cependant, regrouper plusieurs achats peut vous permettre de bénéficier de frais de livraison réduits ou gratuits."
    },
    {
      title: "Proposez-vous des produits bio ou locaux ?",
      content: "Oui ! Nous proposons régulièrement des deals sur des produits bio, locaux et issus de l'agriculture durable. Ces produits sont clairement identifiés sur la page du deal avec un badge spécial. C'est notre façon de soutenir les producteurs locaux tout en vous offrant des produits de qualité."
    },
    {
      title: "Comment puis-je être informé des nouveaux deals ?",
      content: "Vous pouvez vous abonner à notre newsletter pour recevoir les derniers deals directement dans votre boîte mail. Vous pouvez également activer les notifications sur votre compte pour être alerté dès qu'un nouveau deal correspondant à vos préférences est disponible."
    },
    {
      title: "Puis-je offrir un deal à quelqu'un ?",
      content: "Oui ! Lors de votre commande, vous pouvez indiquer une adresse de livraison différente de votre adresse habituelle. Vous pouvez ainsi offrir un produit à un proche. Pour les cadeaux, nous pouvons également ne pas inclure la facture dans le colis sur demande."
    },
    {
      title: "Avez-vous un programme de parrainage ?",
      content: "Oui ! Parrainez vos amis et recevez des réductions sur vos prochains achats. Chaque filleul qui s'inscrit et effectue sa première commande vous fait gagner un crédit utilisable sur la plateforme. Consultez votre espace client pour obtenir votre code de parrainage."
    },
    {
      title: "Les prix incluent-ils toutes les taxes ?",
      content: "Oui, tous les prix affichés sur notre plateforme incluent toutes les taxes applicables (TVA, etc.). Il n'y a pas de coûts cachés, à l'exception des frais de livraison qui sont clairement indiqués lors du passage de commande."
    },
    {
      title: "Comment contacter le service client ?",
      content: "Vous pouvez nous contacter de plusieurs façons : via notre formulaire de contact sur le site, par email à contact@efoods-market.com, par téléphone au +237 695 052 006, ou via nos réseaux sociaux. Notre équipe est disponible du lundi au vendredi de 8h à 18h."
    },
    {
      title: "Mes données personnelles sont-elles protégées ?",
      content: "Absolument. Nous prenons la protection de vos données très au sérieux. Toutes vos informations personnelles et bancaires sont cryptées et sécurisées. Nous ne partageons jamais vos données avec des tiers sans votre consentement. Consultez notre politique de confidentialité pour plus de détails."
    }
  ];

  return (
    <>
      <SeoMeta
        title="Questions Fréquentes (FAQ)"
        description="Trouvez les réponses à vos questions sur les achats groupés"
      />

      <PageHeader title="Questions Fréquentes" />

      <section className="section">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Vous avez des questions sur notre service d'achats groupés ? Consultez notre FAQ pour trouver rapidement les réponses dont vous avez besoin.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Expandable faqs={faqs} />
          </div>

          <div className="mt-16 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="mb-4">Vous ne trouvez pas votre réponse ?</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              Notre équipe est là pour vous aider. N'hésitez pas à nous contacter !
            </p>
            <Link href="/contact" className="btn btn-lg btn-primary font-medium">
              Nous contacter
            </Link>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-3">📚 Guides</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Découvrez comment fonctionnent les achats groupés
              </p>
              <Link href="/how-it-works" className="text-primary font-semibold hover:underline">
                Comment ça marche →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-3">💳 Paiement</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Informations sur les modes de paiement et la livraison
              </p>
              <Link href="/paiements" className="text-primary font-semibold hover:underline">
                En savoir plus →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-3">📋 CGU</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Consultez nos conditions générales d'utilisation
              </p>
              <Link href="/conditions" className="text-primary font-semibold hover:underline">
                Lire les CGU →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQs;
