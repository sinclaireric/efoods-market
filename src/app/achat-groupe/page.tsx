import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import { FaUsers, FaMoneyBillWave, FaShieldAlt, FaMobileAlt, FaGift, FaGlobeAfrica, FaCheckCircle, FaTimesCircle, FaLightbulb, FaEnvelope, FaPhone, FaComments } from "react-icons/fa";

const AchatGroupe = () => {
  return (
    <>
      <SeoMeta
        title="Comprendre l'Achat Groupé"
        description="L'achat groupé : acheter ensemble pour payer moins cher. Découvrez comment efoods market modernise cette pratique pour la rendre accessible à tous."
      />

      <PageHeader title="Comprendre l'Achat Groupé" />

      <section className="section">
        <div className="container">
          <div className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
            
            <div className="text-center mb-12 bg-gradient-to-r from-primary/10 to-primary/5 p-8 rounded-2xl">
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-0">
                L'achat groupé est un concept simple mais puissant : <strong>acheter ensemble pour payer moins cher</strong>. efoods market modernise cette pratique ancestrale avec la technologie pour la rendre accessible à tous.
              </p>
            </div>

            <h2 className="flex items-center gap-3">
              <FaLightbulb className="text-primary" />
              Le Principe
            </h2>

            <div className="grid md:grid-cols-3 gap-6 my-8">
              <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl">
                <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto font-bold text-xl">
                  1
                </div>
                <h3 className="text-center text-lg mb-3">Le Constat</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  Les fournisseurs proposent des <strong>prix dégressifs</strong> en fonction de la quantité achetée. Plus on achète en gros, plus le prix unitaire baisse.
                </p>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 p-6 rounded-xl">
                <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto font-bold text-xl">
                  2
                </div>
                <h3 className="text-center text-lg mb-3">Le Problème</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  Un particulier ne peut généralement pas acheter en grande quantité (coût élevé, problème de stockage, besoin limité).
                </p>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl">
                <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto font-bold text-xl">
                  3
                </div>
                <h3 className="text-center text-lg mb-3">La Solution efoods market</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  Nous regroupons plusieurs acheteurs qui veulent le même produit. <strong>Ensemble</strong>, vous atteignez le volume nécessaire pour obtenir le prix de gros.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-l-4 border-blue-500 p-8 rounded-lg my-8">
              <h3 className="text-blue-800 dark:text-blue-300 mt-0 flex items-center gap-2">
                <FaLightbulb /> Exemple Concret
              </h3>
              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300">
                  Un sac de 50kg de riz coûte <strong className="text-red-600">25 000 FCFA</strong> en boutique.
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Le fournisseur propose <strong className="text-green-600">15 000 FCFA</strong> à partir de 100 sacs.
                </p>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
                  <p className="mb-2 flex items-start gap-2">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span><strong>Avec efoods market :</strong> 100 personnes se regroupent</span>
                  </p>
                  <p className="mb-2 flex items-start gap-2">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span>Chacun paie <strong className="text-green-600">15 000 FCFA</strong> au lieu de 25 000 FCFA</span>
                  </p>
                  <p className="mb-0 flex items-start gap-2">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-xl font-bold text-primary">Économie : 10 000 FCFA par personne (40% de réduction) !</span>
                  </p>
                </div>
              </div>
            </div>

            <h2>Achat Traditionnel vs Achat Groupé</h2>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border-2 border-red-200 dark:border-red-800">
                <h3 className="text-red-700 dark:text-red-400 flex items-center gap-2">
                  <FaTimesCircle /> Achat Traditionnel
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <FaTimesCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span>Prix de détail élevé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaTimesCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span>Marges de distribution importantes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaTimesCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span>Achat individuel</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaTimesCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span>Pas de négociation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaTimesCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span>Prix fixes non négociables</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border-2 border-green-200 dark:border-green-800">
                <h3 className="text-green-700 dark:text-green-400 flex items-center gap-2">
                  <FaCheckCircle /> Achat Groupé efoods market
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span><strong>Prix de gros (-30 à -60%)</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span>Marges réduites au minimum</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span><strong>Pouvoir d'achat collectif</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span>Négociation de groupe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span><strong>Économies garanties</strong></span>
                  </li>
                </ul>
              </div>
            </div>

            <h2>Comment ça Fonctionne en Pratique ?</h2>

            <div className="space-y-6 my-8">
              <div className="flex gap-4 items-start bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 mt-0">Négociation</h3>
                  <p className="mb-0 text-gray-600 dark:text-gray-400">
                    efoods market négocie avec des fournisseurs agréés pour obtenir des prix de gros sur des produits alimentaires de qualité.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 mt-0">Création du groupe</h3>
                  <p className="mb-0 text-gray-600 dark:text-gray-400">
                    Nous publions l'offre sur la plateforme avec un nombre <strong>minimum</strong> et <strong>maximum</strong> de participants.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 mt-0">Collecte</h3>
                  <p className="mb-0 text-gray-600 dark:text-gray-400">
                    Les utilisateurs rejoignent le groupe en versant un acompte (généralement 10% du prix total).
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 mt-0">Validation</h3>
                  <p className="mb-0 text-gray-600 dark:text-gray-400">
                    Une fois le <strong>minimum atteint</strong>, le groupe est validé et la commande globale est passée auprès du fournisseur.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  5
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 mt-0">Paiement & Livraison</h3>
                  <p className="mb-0 text-gray-600 dark:text-gray-400">
                    Chaque participant paie le solde et reçoit son produit <strong>individuellement</strong> à l'adresse de son choix.
                  </p>
                </div>
              </div>
            </div>

            <h2>Les Avantages de l'Achat Groupé</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <FaMoneyBillWave className="text-green-500 text-5xl mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Économies importantes</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                  30 à 60% de réduction sur les prix habituels
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <FaShieldAlt className="text-blue-500 text-5xl mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Sécurité garantie</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                  Produits authentiques, frais, avec garantie qualité
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <FaUsers className="text-purple-500 text-5xl mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Force du collectif</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                  Accès aux prix réservés aux grossistes
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <FaMobileAlt className="text-orange-500 text-5xl mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Simple et rapide</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                  Tout se fait en ligne, livraison à domicile
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <FaGift className="text-pink-500 text-5xl mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Sans engagement</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                  Remboursement si le groupe n'atteint pas son minimum
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <FaGlobeAfrica className="text-teal-500 text-5xl mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Impact social</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                  Rendre les produits de qualité accessibles à tous
                </p>
              </div>
            </div>

            <h2>Questions Fréquentes</h2>

            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Dois-je acheter en grande quantité ?</h4>
                <p className="mb-0"><strong>R :</strong> Non ! Vous n'achetez que la quantité dont vous avez besoin (1 sac de riz, 5kg de tomates, etc.). C'est le <strong>groupe</strong> qui achète en gros, pas vous individuellement.</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Et si je suis le seul intéressé ?</h4>
                <p className="mb-0"><strong>R :</strong> Le groupe ne se validera pas et votre acompte sera <strong>remboursé intégralement</strong> sous 24 à 48 heures. Aucun risque pour vous !</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Les produits sont-ils de bonne qualité ?</h4>
                <p className="mb-0"><strong>R :</strong> Oui ! Nos produits alimentaires sont frais, de qualité premium et proviennent de fournisseurs certifiés. Nous travaillons avec des producteurs et grossistes de confiance au Cameroun.</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Combien de temps ça prend ?</h4>
                <p className="mb-0"><strong>R :</strong> Délai moyen : <strong>3 à 7 jours</strong> entre la validation du groupe et la livraison. Vous êtes informé par email et SMS à chaque étape.</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Puis-je partager avec mes amis et famille ?</h4>
                <p className="mb-0"><strong>R :</strong> Absolument ! Plus le groupe se remplit vite, plus vite tout le monde reçoit ses produits. Partagez le deal sur WhatsApp, Facebook ou par SMS !</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Où sont livrés les produits ?</h4>
                <p className="mb-0"><strong>R :</strong> Nous livrons dans les principales villes du Cameroun : Yaoundé, Douala, Bafoussam, Garoua, et bien d'autres. Consultez la <Link href="/paiements" className="text-primary">page livraison</Link> pour vérifier votre zone.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-8 rounded-2xl mt-12">
              <h2 className="text-white mb-6 text-center">Besoin de Plus d'Informations ?</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <FaEnvelope className="text-4xl mx-auto mb-3" />
                  <p className="font-semibold mb-1">Par Email</p>
                  <a href="mailto:contact@efoods-market.com" className="text-white underline">
                    contact@efoods-market.com
                  </a>
                </div>
                <div className="text-center">
                  <FaPhone className="text-4xl mx-auto mb-3" />
                  <p className="font-semibold mb-1">Par Téléphone</p>
                  <a href="tel:+237695052006" className="text-white underline">
                    +237 695 052 006
                  </a>
                  <p className="text-sm opacity-90">8h-18h, Lun-Ven</p>
                </div>
                <div className="text-center">
                  <FaComments className="text-4xl mx-auto mb-3" />
                  <p className="font-semibold mb-1">Via le site</p>
                  <Link href="/contact" className="text-white underline">
                    Formulaire de contact
                  </Link>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <h3 className="mb-6">Prêt à commencer ?</h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
                Découvrez nos deals actifs et commencez à économiser dès aujourd'hui !
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/deals" className="btn btn-lg btn-primary">
                  Voir les deals actifs
                </Link>
                <Link href="/how-it-works" className="btn btn-lg btn-outline-primary">
                  Guide complet
                </Link>
                <Link href="/faqs" className="btn btn-lg btn-outline-primary">
                  FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AchatGroupe;
