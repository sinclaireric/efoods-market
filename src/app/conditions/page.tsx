import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";

const Conditions = () => {
  return (
    <>
      <SeoMeta
        title="Conditions Générales d'Utilisation"
        description="Consultez nos conditions générales d'utilisation pour les achats groupés"
      />

      <PageHeader title="Conditions Générales d'Utilisation" />

      <section className="section">
        <div className="container">
          <div className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
            
            <h2>1. Objet</h2>
            <p>
              Les présentes Conditions Générales d'Utilisation (CGU) régissent l'utilisation de notre plateforme d'achats groupés de produits alimentaires. En accédant et en utilisant notre service, vous acceptez sans réserve les présentes conditions.
            </p>

            <h2>2. Principe des Achats Groupés</h2>
            <p>
              Notre plateforme permet aux utilisateurs de rejoindre des groupes d'achat pour bénéficier de tarifs préférentiels sur des produits alimentaires de qualité. Un deal devient actif uniquement lorsque le nombre minimum de participants est atteint.
            </p>
            <h3>2.1 Fonctionnement</h3>
            <ul>
              <li>Chaque deal indique un prix normal et un prix groupé</li>
              <li>Un objectif minimum de participants est fixé pour chaque deal</li>
              <li>Si l'objectif n'est pas atteint avant la date limite, le deal est annulé et les participants sont remboursés intégralement</li>
              <li>Une fois l'objectif atteint, le deal est confirmé et la commande est traitée</li>
            </ul>

            <h2>3. Inscription et Compte Utilisateur</h2>
            <p>
              Pour participer aux achats groupés, vous devez créer un compte utilisateur en fournissant des informations exactes et à jour. Vous êtes responsable de la confidentialité de vos identifiants de connexion.
            </p>
            <h3>3.1 Obligations de l'utilisateur</h3>
            <ul>
              <li>Fournir des informations exactes lors de l'inscription</li>
              <li>Maintenir la confidentialité de votre mot de passe</li>
              <li>Notifier immédiatement toute utilisation non autorisée de votre compte</li>
              <li>Ne pas créer plusieurs comptes pour un même utilisateur</li>
            </ul>

            <h2>4. Commandes et Paiement</h2>
            <h3>4.1 Validation de commande</h3>
            <p>
              En rejoignant un deal, vous vous engagez à acheter le produit si le nombre minimum de participants est atteint. Le paiement est effectué au moment de l'inscription au deal.
            </p>
            <h3>4.2 Prix et Tarifs</h3>
            <ul>
              <li>Les prix affichés sont en Francs CFA (FCFA)</li>
              <li>Les prix incluent toutes les taxes applicables</li>
              <li>Les frais de livraison sont indiqués séparément lors de la commande</li>
            </ul>

            <h2>5. Livraison</h2>
            <p>
              Les délais de livraison sont communiqués pour chaque deal. La livraison intervient généralement 3 à 7 jours après la validation du deal.
            </p>
            <h3>5.1 Zones de livraison</h3>
            <p>
              Nous livrons actuellement dans les principales villes. Consultez notre page <Link href="/paiements" className="text-primary">Paiement et Livraison</Link> pour plus de détails.
            </p>

            <h2>6. Droit de Rétractation</h2>
            <p>
              Conformément à la réglementation en vigueur, vous disposez d'un délai de rétractation avant la validation définitive du deal :
            </p>
            <ul>
              <li>Vous pouvez annuler votre participation tant que le deal n'a pas atteint son objectif</li>
              <li>Une fois le deal validé, l'annulation n'est plus possible sauf cas exceptionnels</li>
              <li>Pour les produits frais et alimentaires, le droit de rétractation est limité par la nature périssable des produits</li>
            </ul>

            <h2>7. Garanties et Réclamations</h2>
            <h3>7.1 Qualité des produits</h3>
            <p>
              Nous nous engageons à fournir des produits alimentaires de qualité, conformes aux normes sanitaires en vigueur.
            </p>
            <h3>7.2 Réclamations</h3>
            <p>
              En cas de problème avec votre commande (produit défectueux, erreur de livraison), vous disposez de 48 heures après réception pour nous contacter via notre <Link href="/contact" className="text-primary">formulaire de contact</Link>.
            </p>

            <h2>8. Protection des Données Personnelles</h2>
            <p>
              Vos données personnelles sont collectées et traitées conformément à notre <Link href="/confidentialite" className="text-primary">Politique de Confidentialité</Link>. Elles sont utilisées uniquement dans le cadre de la gestion de vos commandes et de l'amélioration de nos services.
            </p>

            <h2>9. Propriété Intellectuelle</h2>
            <p>
              L'ensemble du contenu du site (textes, images, logos, vidéos) est protégé par les droits de propriété intellectuelle. Toute reproduction ou utilisation sans autorisation est interdite.
            </p>

            <h2>10. Responsabilité</h2>
            <p>
              Nous mettons tout en œuvre pour assurer le bon fonctionnement de la plateforme. Toutefois, nous ne pouvons être tenus responsables :
            </p>
            <ul>
              <li>Des interruptions temporaires du service pour maintenance</li>
              <li>Des retards de livraison dus à des cas de force majeure</li>
              <li>Des erreurs ou inexactitudes dans les informations fournies par les utilisateurs</li>
            </ul>

            <h2>11. Modification des CGU</h2>
            <p>
              Nous nous réservons le droit de modifier les présentes CGU à tout moment. Les utilisateurs seront informés de toute modification substantielle. La version en vigueur est celle accessible sur le site.
            </p>

            <h2>12. Droit Applicable et Litiges</h2>
            <p>
              Les présentes CGU sont régies par le droit en vigueur. En cas de litige, les parties s'efforceront de trouver une solution amiable. À défaut, les tribunaux compétents seront saisis.
            </p>

            <h2>13. Contact</h2>
            <p>
              Pour toute question concernant ces conditions, vous pouvez nous contacter via notre <Link href="/contact" className="text-primary">page de contact</Link>.
            </p>

            <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Date de dernière mise à jour :</strong> Décembre 2025
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Conditions;
