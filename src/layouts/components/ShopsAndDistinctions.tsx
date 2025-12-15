import Image from 'next/image';

const ShopsAndDistinctions = () => {
  return (
    <section className="section py-16">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Nos boutiques - Left Section */}
          <div className="bg-white dark:bg-darkmode-theme-light shadow-lg rounded-lg p-8 border border-gray-200">
            <div className="text-center mb-6">
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">Nos boutiques</h2>
              <h3 className="text-xl lg:text-2xl text-[#8B0000] font-semibold">
                9 Boucheries dans le Sud Ouest
              </h3>
            </div>

            <p className="text-gray-700 dark:text-gray-300 text-center mb-6 leading-relaxed">
              Venez rencontrer nos bouchers dans nos neuf boutiques situées dans le sud-ouest 
              proche de Toulouse. Chacune d'entre elles met en avant les savoir-faire locaux en 
              travaillant avec des éleveurs à proximité des boutiques.
            </p>

            {/* Images Grid - 3 boutiques */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="relative h-32 bg-gray-200 rounded overflow-hidden">
                <Image
                  src="/images/service-1.png"
                  alt="Boutique 1"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-32 bg-gray-200 rounded overflow-hidden">
                <Image
                  src="/images/service-2.png"
                  alt="Boutique 2"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-32 bg-gray-200 rounded overflow-hidden">
                <Image
                  src="/images/service-3.png"
                  alt="Boutique 3"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Button */}
            <div className="text-center">
              <a
                href="/boutiques"
                className="inline-block bg-[#8B0000] hover:bg-[#A00000] text-white font-semibold px-8 py-3 rounded transition-colors uppercase text-sm"
              >
                Trouver nos boucheries
              </a>
            </div>
          </div>

          {/* Nos distinctions - Right Section */}
          <div className="bg-white dark:bg-darkmode-theme-light shadow-lg rounded-lg p-8 border border-gray-200">
            <div className="text-center mb-6">
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">Nos distinctions</h2>
              <h3 className="text-xl lg:text-2xl text-[#8B0000] font-semibold">
                N°1 des Boucheries en Ligne
              </h3>
            </div>

            <p className="text-gray-700 dark:text-gray-300 text-center mb-6 leading-relaxed">
              Depuis 1922, la qualité est notre ligne de conduite. Nous exigeons tous les jours ce qu'il 
              se fait de mieux Grâce à vous, nous avons reçu de nombreuses distinctions qui 
              reflètent notre engagement envers l'excellence.
            </p>

            {/* Badges Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Badge 1 - Meilleure livraison */}
              <div className="flex items-center justify-center bg-gradient-to-br from-amber-600 to-amber-800 text-white p-4 rounded-lg shadow-md">
                <div className="text-center">
                  <div className="text-3xl mb-1">🏆</div>
                  <div className="font-bold text-sm">Meilleure livraison</div>
                  <div className="text-xs">Palmarès Concurrence</div>
                  <div className="text-2xl font-bold mt-1">3/5</div>
                </div>
              </div>

              {/* Badge 2 - Capital 2023 */}
              <div className="flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 rounded-lg shadow-md">
                <div className="text-center">
                  <div className="text-xs font-semibold">PALMARÈS FRANCE</div>
                  <div className="text-lg font-bold">Capital</div>
                  <div className="text-sm font-bold">MEILLEUR SITE</div>
                  <div className="text-lg font-bold">EN LIGNE</div>
                  <div className="text-xs mt-1">Boucherie N°1 en France</div>
                  <div className="text-2xl font-bold">2023</div>
                </div>
              </div>

              {/* Badge 3 - Capital 2024 */}
              <div className="flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 rounded-lg shadow-md">
                <div className="text-center">
                  <div className="text-xs font-semibold">PALMARÈS FRANCE</div>
                  <div className="text-lg font-bold">Capital</div>
                  <div className="text-sm font-bold">MEILLEUR SITE</div>
                  <div className="text-lg font-bold">EN LIGNE</div>
                  <div className="text-xs mt-1">Boucherie N°1 en France</div>
                  <div className="text-2xl font-bold">2024</div>
                </div>
              </div>

              {/* Badge 4 - Excellence */}
              <div className="flex items-center justify-center bg-gradient-to-br from-amber-500 to-amber-700 p-4 rounded-lg shadow-md">
                <div className="text-center text-white">
                  <div className="text-4xl mb-2">🥇</div>
                  <div className="font-bold text-sm">Excellence</div>
                  <div className="text-xs">Qualité Premium</div>
                </div>
              </div>
            </div>

            {/* Button */}
            <div className="text-center">
              <a
                href="/distinctions"
                className="inline-block bg-[#8B0000] hover:bg-[#A00000] text-white font-semibold px-8 py-3 rounded transition-colors uppercase text-sm"
              >
                Découvrir nos distinctions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopsAndDistinctions;
