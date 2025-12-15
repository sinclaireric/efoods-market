import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";

const MentionsLegales = () => {
  return (
    <>
      <SeoMeta
        title="Mentions Légales"
        description="Mentions légales de notre plateforme d'achats groupés"
      />

      <PageHeader title="Mentions Légales" />

      <section className="section">
        <div className="container">
          <div className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
            
            <h2>1. Éditeur du Site</h2>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <p><strong>Raison sociale :</strong> efoodsmarket</p>
              <p><strong>Forme juridique :</strong> SARL</p>
              <p><strong>Capital social :</strong> 999 999 FCFA</p>
              <p><strong>Siège social :</strong> Nsam escale, Yaoundé, Cameroun</p>
              <p><strong>Numéro RCCM :</strong> CM-NSI-02-2025-B12-00752</p>
              <p><strong>Numéro d'identification fiscale (NIF) :</strong> M102518104857Y</p>
              <p><strong>Email :</strong> contact@efoods-market.com</p>
              <p><strong>Téléphone :</strong> +237 695 052 006</p>
            </div>

            <h2>2. Directeur de la Publication</h2>
            <p>
              <strong>Nom :</strong> Marie Ange Etogo<br />
              <strong>Fonction :</strong> Directrice Générale
            </p>

            <h2>3. Hébergement du Site</h2>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <p><strong>Hébergeur :</strong> Vercel Inc.</p>
              <p><strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, USA</p>
              <p><strong>Site web :</strong> <a href="https://vercel.com" target="_blank" rel="noopener" className="text-primary">vercel.com</a></p>
            </div>

            <h2>4. Propriété Intellectuelle</h2>
            <p>
              L'ensemble du contenu de ce site (structure, textes, images, graphismes, logos, icônes, sons, logiciels) est la propriété exclusive de efoodsmarket, à l'exception des marques, logos ou contenus appartenant à d'autres sociétés partenaires ou auteurs.
            </p>
            <p>
              Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, de ces différents éléments est strictement interdite sans l'accord exprès par écrit de efoodsmarket.
            </p>
            <p>
              Cette représentation ou reproduction, par quelque procédé que ce soit, constitue une contrefaçon sanctionnée par les articles du Code de la propriété intellectuelle.
            </p>

            <h2>5. Protection des Données Personnelles</h2>
            <p>
              Conformément à la loi relative à la protection des données personnelles, vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant.
            </p>
            <p>
              Pour exercer ce droit, veuillez nous contacter via notre <Link href="/contact" className="text-primary">formulaire de contact</Link> ou par email à : privacy@efoods-market.com
            </p>
            <p>
              Pour plus d'informations sur le traitement de vos données personnelles, consultez notre <Link href="/confidentialite" className="text-primary">Politique de Confidentialité</Link>.
            </p>

            <h2>6. Cookies</h2>
            <p>
              Ce site utilise des cookies pour améliorer l'expérience utilisateur et réaliser des statistiques de visites. En naviguant sur ce site, vous acceptez l'utilisation de cookies conformément à notre politique de cookies.
            </p>
            <p>
              Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela peut limiter certaines fonctionnalités du site.
            </p>

            <h2>7. Liens Hypertextes</h2>
            <p>
              Le site peut contenir des liens vers d'autres sites web. efoodsmarket n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
            </p>
            <p>
              La mise en place d'un lien hypertexte vers le présent site nécessite une autorisation préalable. Toute demande doit être adressée par email à : contact@efoods-market.com
            </p>

            <h2>8. Responsabilité</h2>
            <p>
              efoodsmarket s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, elle ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations disponibles.
            </p>
            <p>
              efoodsmarket décline toute responsabilité :
            </p>
            <ul>
              <li>Pour toute imprécision, inexactitude ou omission portant sur des informations disponibles sur le site</li>
              <li>Pour tous dommages résultant d'une intrusion frauduleuse d'un tiers ayant entraîné une modification des informations</li>
              <li>Pour tous dommages directs ou indirects causés à l'utilisateur, quelle qu'en soit la nature</li>
              <li>Pour les interruptions temporaires d'accès au site pour des opérations de maintenance, de mise à jour ou d'amélioration</li>
            </ul>

            <h2>9. Droit Applicable</h2>
            <p>
              Les présentes mentions légales sont régies par le droit camerounais. En cas de litige et à défaut d'accord amiable, le litige sera porté devant les tribunaux compétents du Cameroun.
            </p>

            <h2>10. Crédits</h2>
            <p>
              <strong>Conception et développement :</strong> [Nom de l'agence ou développeur]<br />
              <strong>Photographies :</strong> [Sources des images, photographes]<br />
              <strong>Icônes :</strong> [Sources des icônes]
            </p>

            <h2>11. Contact</h2>
            <p>
              Pour toute question ou demande d'information concernant le site, vous pouvez nous contacter :
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <p><strong>Par email :</strong> contact@efoods-market.com</p>
              <p><strong>Par téléphone :</strong> +237 695 052 006</p>
              <p><strong>Par courrier :</strong> Nsam escale, Yaoundé, Cameroun</p>
              <p><strong>Via notre formulaire :</strong> <Link href="/contact" className="text-primary">Page de contact</Link></p>
            </div>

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

export default MentionsLegales;
