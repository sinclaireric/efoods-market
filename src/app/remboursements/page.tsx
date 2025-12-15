import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import { FaCheckCircle, FaTimesCircle, FaExclamationTriangle, FaShieldAlt, FaClock, FaEnvelope, FaPhone, FaComments } from "react-icons/fa";

const Remboursements = () => {
  return (
    <>
      <SeoMeta
        title="Remboursements & Annulations"
        description="Tout ce que vous devez savoir sur les remboursements et annulations sur efoods market"
      />

      <PageHeader title="Remboursements & Annulations" />

      <section className="section">
        <div className="container">
          <div className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
            
            <div className="text-center mb-12">
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Chez efoods market, nous voulons que vous achetiez en toute confiance. Voici tout ce que vous devez savoir sur les remboursements et annulations.
              </p>
            </div>

            <h2 className="flex items-center gap-3">
              <FaShieldAlt className="text-primary" />
              Cas de Remboursement Automatique
            </h2>
            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-6 rounded-lg mb-8">
              <h3 className="text-green-800 dark:text-green-300 mt-0 flex items-center gap-2">
                <FaCheckCircle /> Remboursement Garanti
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Vous êtes automatiquement remboursé dans les situations suivantes :
              </p>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span><strong>Objectif non atteint :</strong> Le nombre minimum de participants n'est pas atteint avant la date limite du deal</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span><strong>Annulation avant validation :</strong> Vous vous retirez d'un groupe avant que le nombre minimum soit atteint</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span><strong>Non-livraison :</strong> Le produit n'a pas été livré dans les délais convenus sans raison valable</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span><strong>Fournisseur défaillant :</strong> Le fournisseur ne peut honorer la commande après validation du groupe</span>
                </li>
              </ul>
            </div>

            <h2>Politique d'Annulation</h2>
            
            <h3 className="text-orange-700 dark:text-orange-400">Avant validation du groupe :</h3>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-6">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-blue-600 mt-1 flex-shrink-0" />
                  <span>Annulation gratuite possible à tout moment</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-blue-600 mt-1 flex-shrink-0" />
                  <span>Remboursement intégral sous 24 à 48 heures</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-blue-600 mt-1 flex-shrink-0" />
                  <span>Aucun frais d'annulation</span>
                </li>
              </ul>
            </div>

            <h3 className="text-red-700 dark:text-red-400">Après validation du groupe :</h3>
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-6 rounded-lg mb-8">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <FaTimesCircle className="text-red-600 mt-1 flex-shrink-0" />
                  <span>L'annulation n'est plus possible</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaTimesCircle className="text-red-600 mt-1 flex-shrink-0" />
                  <span>La commande est déjà passée auprès du fournisseur</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaTimesCircle className="text-red-600 mt-1 flex-shrink-0" />
                  <span>L'acompte n'est pas remboursable</span>
                </li>
              </ul>
              <div className="mt-4 p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <p className="text-sm mb-0 flex items-start gap-2">
                  <FaExclamationTriangle className="text-yellow-600 mt-1 flex-shrink-0" />
                  <span><strong>Exception :</strong> Si le fournisseur ne peut honorer la commande, remboursement intégral garanti.</span>
                </p>
              </div>
            </div>

            <h2>Retours et Produits Défectueux</h2>
            <p>
              Si vous recevez un produit défectueux ou non conforme :
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-primary font-bold text-xl">1</span>
                </div>
                <h3 className="text-center text-lg mb-3">Signalement immédiat</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  Contactez-nous dans les <strong>7 jours</strong> suivant la livraison
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-primary font-bold text-xl">2</span>
                </div>
                <h3 className="text-center text-lg mb-3">Preuves à fournir</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  Photos, vidéo de déballage et description du problème
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-primary font-bold text-xl">3</span>
                </div>
                <h3 className="text-center text-lg mb-3">Solutions proposées</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  Remplacement, remboursement ou réparation
                </p>
              </div>
            </div>

            <h3>Preuves à fournir</h3>
            <ul>
              <li>Photos du produit et de l'emballage</li>
              <li>Vidéo du déballage (si possible)</li>
              <li>Description précise du problème</li>
              <li>Bon de livraison signé</li>
            </ul>

            <h3>Solutions proposées</h3>
            <p>Selon le cas, nous vous proposons :</p>
            <div className="grid md:grid-cols-3 gap-4 my-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-lg text-center">
                <div className="text-4xl mb-3">1️⃣</div>
                <h4 className="font-bold mb-2">Remplacement</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Envoi d'un produit neuf identique</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-lg text-center">
                <div className="text-4xl mb-3">2️⃣</div>
                <h4 className="font-bold mb-2">Remboursement total</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Si remplacement impossible</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg text-center">
                <div className="text-4xl mb-3">3️⃣</div>
                <h4 className="font-bold mb-2">Réparation</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Si défaut mineur avec garantie</p>
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-6 rounded-lg mb-8">
              <h3 className="text-yellow-800 dark:text-yellow-300 mt-0 flex items-center gap-2">
                <FaExclamationTriangle /> Conditions Importantes
              </h3>
              <ul className="mb-0">
                <li>Le produit doit être dans son emballage d'origine</li>
                <li>Non utilisé (sauf pour vérification initiale)</li>
                <li>Tous les accessoires et documents doivent être présents</li>
                <li>Les produits personnalisés ne sont pas remboursables</li>
                <li>Les denrées périssables ne sont pas retournables</li>
              </ul>
            </div>

            <h2 className="flex items-center gap-3">
              <FaClock className="text-primary" />
              Délais de Remboursement
            </h2>
            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-6 py-3 text-left">Type de remboursement</th>
                    <th className="px-6 py-3 text-left">Délai</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b dark:border-gray-700">
                    <td className="px-6 py-4">Deal non validé</td>
                    <td className="px-6 py-4 font-semibold text-green-600">24 à 48 heures</td>
                  </tr>
                  <tr className="border-b dark:border-gray-700">
                    <td className="px-6 py-4">Annulation avant validation</td>
                    <td className="px-6 py-4 font-semibold text-green-600">24 à 48 heures</td>
                  </tr>
                  <tr className="border-b dark:border-gray-700">
                    <td className="px-6 py-4">Produit défectueux</td>
                    <td className="px-6 py-4 font-semibold text-blue-600">3 à 7 jours ouvrables</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">Non-livraison</td>
                    <td className="px-6 py-4 font-semibold text-blue-600">5 à 10 jours ouvrables</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-8">
              <p className="mb-0 flex items-start gap-2">
                <span className="text-2xl">💡</span>
                <span><strong>Bon à savoir :</strong> Le remboursement est toujours effectué sur le même moyen de paiement que celui utilisé initialement.</span>
              </p>
            </div>

            <h2>Demander un Remboursement</h2>
            
            <h3>Via votre compte :</h3>
            <ol>
              <li>Connectez-vous à votre compte</li>
              <li>Allez dans "Mes participations"</li>
              <li>Sélectionnez la commande concernée</li>
              <li>Cliquez sur "Demander un remboursement"</li>
              <li>Remplissez le formulaire et joignez les preuves</li>
            </ol>

            <h3>Par email :</h3>
            <p>Envoyez votre demande à <a href="mailto:contact@efoods-market.com" className="text-primary">contact@efoods-market.com</a> avec :</p>
            <ul>
              <li>Numéro de commande</li>
              <li>Motif du remboursement</li>
              <li>Photos/preuves</li>
              <li>Vos coordonnées</li>
            </ul>

            <h3>Par téléphone :</h3>
            <p>Appelez le <a href="tel:+237695052006" className="text-primary font-semibold">+237 695 052 006</a> (8h-18h, Lun-Ven)</p>

            <h2>Suivi de Votre Demande</h2>
            <p>Après soumission de votre demande :</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow text-center">
                <FaCheckCircle className="text-green-500 text-3xl mx-auto mb-2" />
                <p className="text-sm font-semibold">Confirmation de réception</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">sous 24h</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow text-center">
                <FaClock className="text-blue-500 text-3xl mx-auto mb-2" />
                <p className="text-sm font-semibold">Analyse du dossier</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">sous 48h</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow text-center">
                <FaEnvelope className="text-purple-500 text-3xl mx-auto mb-2" />
                <p className="text-sm font-semibold">Décision communiquée</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">par email et SMS</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow text-center">
                <FaShieldAlt className="text-orange-500 text-3xl mx-auto mb-2" />
                <p className="text-sm font-semibold">Remboursement traité</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">selon délais indiqués</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-8 rounded-2xl text-center my-12">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold mb-3">Votre Satisfaction, Notre Priorité</h3>
              <p className="text-lg mb-0">
                Nous traitons chaque demande de remboursement avec soin et rapidité. En cas de doute, nous privilégions toujours la satisfaction client.
              </p>
            </div>

            <h2>Questions Fréquentes</h2>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Puis-je changer d'avis après validation du groupe ?</h4>
                <p className="mb-0"><strong>R :</strong> Non, une fois le groupe validé, la commande est ferme. C'est pourquoi nous vous laissons tout le temps de réfléchir avant validation.</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Le remboursement inclut-il les frais de livraison ?</h4>
                <p className="mb-0"><strong>R :</strong> Oui, si le problème vient de notre côté (produit défectueux, non-livraison). Non, si vous vous retirez d'un groupe avant validation.</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Combien de temps ai-je pour signaler un défaut ?</h4>
                <p className="mb-0"><strong>R :</strong> 7 jours à compter de la livraison. Au-delà, contactez le SAV du constructeur avec votre garantie.</p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-primary mb-2">Q : Que faire si mon produit alimentaire est périmé ?</h4>
                <p className="mb-0"><strong>R :</strong> Contactez-nous immédiatement avec photos. Remboursement ou remplacement garanti dans les 24h.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-8 rounded-2xl mt-12">
              <h2 className="text-white mb-6 text-center">Besoin d'Aide ?</h2>
              <p className="text-center text-lg mb-6">
                Notre équipe est là pour vous accompagner
              </p>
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
              <h3 className="mb-6">Consultez aussi</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/how-it-works" className="btn btn-outline-primary">
                  Comment ça marche
                </Link>
                <Link href="/conditions" className="btn btn-outline-primary">
                  Conditions d'utilisation
                </Link>
                <Link href="/faqs" className="btn btn-outline-primary">
                  Questions fréquentes
                </Link>
                <Link href="/paiements" className="btn btn-outline-primary">
                  Paiement et Livraison
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Remboursements;
