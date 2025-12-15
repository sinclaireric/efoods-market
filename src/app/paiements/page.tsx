import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import { FaMobileAlt, FaCreditCard, FaMoneyBillWave, FaTruck, FaCheckCircle, FaClock } from "react-icons/fa";

const PaiementsLivraison = () => {
  return (
    <>
      <SeoMeta
        title="Paiement et Livraison"
        description="Découvrez nos modes de paiement et options de livraison"
      />

      <PageHeader title="Paiement et Livraison" />

      <section className="section">
        <div className="container">
          
          <div className="mb-20">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="mb-4">Modes de Paiement</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Nous proposons plusieurs options de paiement sécurisées pour votre confort
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaMobileAlt className="text-primary text-4xl" />
                </div>
                <h3 className="text-xl font-bold mb-4">Mobile Money</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Payez facilement avec votre téléphone mobile
                </p>
                <ul className="text-left space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Orange Money
                  </li>
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    MTN Mobile Money
                  </li>
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Traitement instantané
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaCreditCard className="text-primary text-4xl" />
                </div>
                <h3 className="text-xl font-bold mb-4">Carte Bancaire</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Paiement sécurisé par carte
                </p>
                <ul className="text-left space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Visa / Mastercard
                  </li>
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Paiement sécurisé SSL
                  </li>
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Validation immédiate
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaMoneyBillWave className="text-primary text-4xl" />
                </div>
                <h3 className="text-xl font-bold mb-4">Paiement à la livraison</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Payez en espèces au livreur
                </p>
                <ul className="text-left space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Disponible dans certaines zones
                  </li>
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Paiement en espèces
                  </li>
                  <li className="flex items-center">
                    <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                    Frais supplémentaires : 500 FCFA
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h4 className="font-bold mb-2 text-blue-900 dark:text-blue-300">🔒 Paiement 100% Sécurisé</h4>
              <p className="text-blue-800 dark:text-blue-200">
                Toutes les transactions sont cryptées et sécurisées. Vos informations bancaires ne sont jamais stockées sur nos serveurs. Nous utilisons des protocoles de sécurité conformes aux standards internationaux.
              </p>
            </div>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="mb-4">Livraison</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Nous livrons vos produits dans les meilleures conditions
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl">
                <FaTruck className="text-primary text-5xl mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Livraison rapide</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  3 à 7 jours ouvrables après validation du deal
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl">
                <FaClock className="text-primary text-5xl mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Suivi en temps réel</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Suivez votre commande depuis votre compte
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl">
                <FaCheckCircle className="text-primary text-5xl mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Fraîcheur garantie</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Produits contrôlés et emballés avec soin
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
              <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-6">
                <h3 className="text-2xl font-bold">Zones et Tarifs de Livraison</h3>
              </div>
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 font-semibold">Zone</th>
                        <th className="text-left py-3 px-4 font-semibold">Villes</th>
                        <th className="text-left py-3 px-4 font-semibold">Délai</th>
                        <th className="text-right py-3 px-4 font-semibold">Tarif</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-3 px-4"><span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 px-2 py-1 rounded text-sm font-medium">Zone 1</span></td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">Ouagadougou centre</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">3-4 jours</td>
                        <td className="py-3 px-4 text-right font-semibold">1,000 FCFA</td>
                      </tr>
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-3 px-4"><span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded text-sm font-medium">Zone 2</span></td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">Ouagadougou périphérie, Bobo-Dioulasso</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">4-5 jours</td>
                        <td className="py-3 px-4 text-right font-semibold">1,500 FCFA</td>
                      </tr>
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-3 px-4"><span className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300 px-2 py-1 rounded text-sm font-medium">Zone 3</span></td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">Koudougou, Ouahigouya, Banfora</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">5-7 jours</td>
                        <td className="py-3 px-4 text-right font-semibold">2,500 FCFA</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4"><span className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 px-2 py-1 rounded text-sm font-medium">Zone 4</span></td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">Autres villes</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">7-10 jours</td>
                        <td className="py-3 px-4 text-right font-semibold">3,500 FCFA</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <p className="text-green-800 dark:text-green-200 font-semibold">
                    🎁 Livraison GRATUITE pour les commandes supérieures à 50,000 FCFA dans les zones 1 et 2 !
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
              <h3 className="text-2xl font-bold mb-6">Comment se déroule la livraison ?</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">1</div>
                  <div>
                    <h4 className="font-semibold mb-1">Validation du deal</h4>
                    <p className="text-gray-600 dark:text-gray-400">Une fois l'objectif atteint, vous recevez une confirmation par email et SMS.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">2</div>
                  <div>
                    <h4 className="font-semibold mb-1">Préparation de commande</h4>
                    <p className="text-gray-600 dark:text-gray-400">Vos produits sont soigneusement sélectionnés et emballés.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">3</div>
                  <div>
                    <h4 className="font-semibold mb-1">Expédition</h4>
                    <p className="text-gray-600 dark:text-gray-400">Vous recevez un numéro de suivi pour suivre votre colis.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">4</div>
                  <div>
                    <h4 className="font-semibold mb-1">Réception</h4>
                    <p className="text-gray-600 dark:text-gray-400">Le livreur vous contacte avant la livraison. Vérifiez votre commande à la réception.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
              <h4 className="font-bold mb-3 text-orange-900 dark:text-orange-300">⚠️ Informations importantes</h4>
              <ul className="space-y-2 text-orange-800 dark:text-orange-200">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Assurez-vous que votre adresse de livraison est complète et correcte
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Un numéro de téléphone valide est requis pour la livraison
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Vérifiez l'état de votre commande dès réception
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  En cas de problème, contactez-nous dans les 48h
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="mb-4">Des questions ?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Consultez notre FAQ ou contactez-nous pour plus d'informations
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/faqs" className="btn btn-lg btn-outline-primary font-medium">
                Voir la FAQ
              </Link>
              <Link href="/contact" className="btn btn-lg btn-primary font-medium">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PaiementsLivraison;
