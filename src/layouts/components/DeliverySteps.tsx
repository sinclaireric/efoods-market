import Image from 'next/image';

interface Step {
  number: number;
  title: string;
  description: string;
  icon: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Préparation du panier",
    description: "Je prépare et valide mon panier avec les produits de mon choix.",
    icon: "/images/step1.png"
  },
  {
    number: 2,
    title: "Choix de la livraison",
    description: "Je sélectionne la date qui me convient, du mardi au samedi matin.",
    icon: "/images/step2.png"
  },
  {
    number: 3,
    title: "Livraison frigorifique",
    description: "Ma commande se prépare et s'expédie la veille de mon jour de livraison par camion frigorifique.",
    icon: "/images/step3.png"
  },
  {
    number: 4,
    title: "Réception du colis",
    description: "Je suis informé par SMS du lieu Email de l'arrivée de ma commande.",
    icon: "/images/step4.png"
  }
];

const DeliverySteps = () => {
  return (
    <section 
      className="section relative py-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/images/background.webp)' }}
    >
      {/* Overlay pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-white/80 dark:bg-darkmode-theme-light/80"></div>
      
      <div className="container relative z-10">
        <div className="text-center mb-12">
          <h2 className="mb-4">Livraison de viande en ligne, au jour et au lieu de votre choix</h2>
          <a 
            href="#" 
            className="inline-block bg-[#8B0000] hover:bg-[#A00000] text-white font-semibold px-8 py-3 rounded transition-colors"
          >
            EN SAVOIR PLUS
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div 
              key={step.number}
              className="flex flex-col items-center text-center"
            >
              {/* Icône */}
              <div className="mb-4 relative w-16 h-16">
                <Image
                  src={step.icon}
                  alt={step.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              {/* Ligne de séparation */}
              <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-4"></div>

              {/* Titre avec numéro */}
              <h3 className="text-[#8B0000] font-bold text-lg mb-3">
                {step.number} - {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverySteps;
