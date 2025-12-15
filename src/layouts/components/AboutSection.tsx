import Image from 'next/image';

const AboutSection = () => {
  return (
    <section 
      className="section relative py-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/images/background.webp)' }}
    >
      {/* Overlay pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-white/90 dark:bg-darkmode-theme-light/90"></div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative w-full h-[400px] lg:h-[500px] overflow-hidden rounded-lg shadow-xl">
              <Image
                src="/images/bg.jpg"
                alt="Achats groupés alimentaires"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Content Section */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              L'achat groupé alimentaire
            </h2>
            <h3 className="text-xl lg:text-2xl text-[#8B0000] font-semibold mb-6">
              Économisez ensemble sur vos produits préférés
            </h3>
            <p className="text-base lg:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Rejoignez des milliers de personnes qui économisent sur leurs courses alimentaires grâce aux achats groupés ! Ensemble, nous obtenons des prix imbattables sur des produits de qualité. Plus nous sommes nombreux, plus nous économisons. C'est simple : découvrez nos deals, rejoignez un groupe, et profitez de réductions exceptionnelles sur vos produits préférés !

            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
