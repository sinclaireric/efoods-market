import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import { FaUsers, FaShoppingCart, FaTruck, FaCheckCircle } from "react-icons/fa";

const HowItWorks = () => {
  return (
    <>
      <SeoMeta
        title="Comment ça marche"
        description="Découvrez comment fonctionnent les achats groupés sur notre plateforme"
      />

      <PageHeader title="Comment ça marche ?" />

      <section className="section">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="mb-4">L'achat groupé en 4 étapes simples</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Économisez sur vos produits alimentaires préférés en rejoignant des groupes d'achat. Plus nous sommes nombreux, plus le prix baisse !
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaShoppingCart className="text-primary text-4xl" />
              </div>
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Choisissez un deal</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Parcourez nos deals actifs et sélectionnez les produits qui vous intéressent avec des prix réduits.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaUsers className="text-primary text-4xl" />
              </div>
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Rejoignez le groupe</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Inscrivez-vous au deal et rejoignez d'autres acheteurs pour atteindre l'objectif minimum.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle className="text-primary text-4xl" />
              </div>
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Deal validé</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Une fois l'objectif atteint, le deal est confirmé et votre commande est préparée.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaTruck className="text-primary text-4xl" />
              </div>
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                4
              </div>
              <h3 className="text-xl font-bold mb-3">Recevez vos produits</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Votre commande vous est livrée à l'adresse indiquée sous 3 à 7 jours.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="mb-4">Pourquoi les achats groupés ?</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  L'union fait la force ! En regroupant nos achats, nous pouvons négocier des prix plus avantageux auprès des producteurs et fournisseurs.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <span>Économisez jusqu'à 40% sur vos produits préférés</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <span>Accédez à des produits de qualité à prix réduits</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <span>Soutenez les producteurs locaux</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <span>Réduisez le gaspillage alimentaire</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4">Exemple concret</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Prix normal</p>
                    <p className="text-2xl line-through text-gray-400">4,500 FCFA</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Prix groupé (20+ participants)</p>
                    <p className="text-3xl font-bold text-primary">3,200 FCFA</p>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-2 rounded-lg text-center font-semibold">
                    Vous économisez 1,300 FCFA (29%)
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
            <h2>Questions fréquentes</h2>
            
            <h3>Que se passe-t-il si l'objectif n'est pas atteint ?</h3>
            <p>
              Si le nombre minimum de participants n'est pas atteint avant la date limite, le deal est automatiquement annulé et tous les participants sont remboursés intégralement sous 24 à 48 heures.
            </p>

            <h3>Puis-je annuler ma participation ?</h3>
            <p>
              Vous pouvez annuler votre participation à un deal tant qu'il n'a pas été validé (c'est-à-dire avant que l'objectif soit atteint). Une fois le deal confirmé, l'annulation n'est plus possible.
            </p>

            <h3>Comment sont garantis la qualité et la fraîcheur des produits ?</h3>
            <p>
              Nous travaillons exclusivement avec des producteurs et fournisseurs certifiés. Les produits sont commandés une fois le deal validé et livrés dans les meilleurs délais pour garantir leur fraîcheur.
            </p>

            <h3>Quels modes de paiement acceptez-vous ?</h3>
            <p>
              Nous acceptons plusieurs modes de paiement sécurisés : Mobile Money, cartes bancaires, et paiement à la livraison dans certaines zones. Consultez notre page <Link href="/paiements" className="text-primary">Paiement et Livraison</Link> pour plus de détails.
            </p>

            <h3>Dans quelles zones livrez-vous ?</h3>
            <p>
              Nous livrons actuellement dans les principales villes du Cameroun. Les frais et délais de livraison varient selon votre localisation. Consultez notre page de <Link href="/paiements" className="text-primary">livraison</Link> pour vérifier si votre zone est couverte.
            </p>
          </div>

          <div className="text-center mt-16">
            <h2 className="mb-4">Prêt à commencer ?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Rejoignez des milliers de personnes qui économisent sur leurs courses alimentaires
            </p>
            <Link href="/deals" className="btn btn-lg btn-primary font-medium">
              Découvrir les deals actifs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
