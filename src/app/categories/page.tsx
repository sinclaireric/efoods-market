import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import Image from "next/image";
import { FaAppleAlt, FaFish, FaBreadSlice, FaCheese, FaLeaf, FaDrumstickBite, FaCarrot, FaWineBottle, FaBoxOpen } from "react-icons/fa";
import { getDealCategories, getDealCountsByCategory } from "@/lib/supabase";
import type { DealCategory } from "@/lib/supabase/types";

// Helper function to get icon and color for categories
const getCategoryStyle = (slug: string) => {
  const styles: Record<string, { icon: JSX.Element; color: string; description: string }> = {
    "viandes": {
      icon: <FaDrumstickBite className="text-5xl" />,
      color: "from-red-500 to-red-600",
      description: "Bœuf, poulet, agneau et plus encore"
    },
    "poissons": {
      icon: <FaFish className="text-5xl" />,
      color: "from-blue-500 to-blue-600",
      description: "Produits frais de la mer"
    },
    "fruits-legumes": {
      icon: <FaCarrot className="text-5xl" />,
      color: "from-green-500 to-green-600",
      description: "Produits frais et de saison"
    },
    "laitiers": {
      icon: <FaCheese className="text-5xl" />,
      color: "from-yellow-500 to-yellow-600",
      description: "Fromages, yaourts, laits"
    },
    "epicerie": {
      icon: <FaBreadSlice className="text-5xl" />,
      color: "from-orange-500 to-orange-600",
      description: "Riz, pâtes, huiles, conserves"
    },
    "boissons": {
      icon: <FaWineBottle className="text-5xl" />,
      color: "from-purple-500 to-purple-600",
      description: "Jus, eaux, sodas"
    },
    "fruits-secs": {
      icon: <FaAppleAlt className="text-5xl" />,
      color: "from-amber-500 to-amber-600",
      description: "Noix, amandes, dattes"
    },
    "bio": {
      icon: <FaLeaf className="text-5xl" />,
      color: "from-lime-500 to-lime-600",
      description: "Produits biologiques certifiés"
    }
  };

  return styles[slug] || {
    icon: <FaBoxOpen className="text-5xl" />,
    color: "from-gray-500 to-gray-600",
    description: "Découvrez nos produits"
  };
};

const Categories = async () => {
  // Fetch categories and deal counts from database
  const [dbCategories, dealCounts] = await Promise.all([
    getDealCategories(),
    getDealCountsByCategory()
  ]);

  // Map database categories to UI format
  const categories = dbCategories.map((category: DealCategory) => {
    const style = getCategoryStyle(category.slug);
    return {
      name: category.name,
      description: style.description,
      icon: style.icon,
      link: `/deals?category=${category.slug}`,
      color: style.color,
      deals: dealCounts[category.id] || 0,
      slug: category.slug,
      imageUrl: category.image_url
    };
  });

  // Get top 3 categories by deal count
  const topCategories = [...categories]
    .sort((a, b) => b.deals - a.deals)
    .slice(0, 3);

  // Gradient colors for ranking
  const rankColors = [
    "from-orange-500 to-orange-600",
    "from-green-500 to-green-600",
    "from-red-500 to-red-600"
  ];

  return (
    <>
      <SeoMeta
        title="Catégories de Produits"
        description="Explorez toutes nos catégories de produits alimentaires en achats groupés"
      />

      <PageHeader title="Catégories de Produits" />

      <section className="section">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Découvrez nos différentes catégories de produits alimentaires et trouvez les deals qui vous intéressent. Économisez sur une large gamme de produits de qualité !
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={category.link}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="p-8 text-center">
                  <div className={`bg-gradient-to-br ${category.color} text-white w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    {category.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {category.description}
                  </p>
                  
                  <div className="inline-flex items-center justify-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                    {category.deals} deals actifs
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 md:p-12 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="mb-4">🇨🇲 Produits Locaux</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Nous soutenons les producteurs locaux camerounais en proposant régulièrement des deals sur des produits du terroir. Consommez local, économisez et soutenez l'économie nationale !
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center mr-3 text-sm">✓</span>
                    <span>Produits cultivés au Cameroun</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center mr-3 text-sm">✓</span>
                    <span>Soutien aux producteurs locaux</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center mr-3 text-sm">✓</span>
                    <span>Fraîcheur garantie</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center mr-3 text-sm">✓</span>
                    <span>Prix compétitifs</span>
                  </li>
                </ul>
                <Link href="/deals?category=local" className="btn btn-lg btn-primary font-medium">
                  Voir les produits locaux
                </Link>
              </div>
              <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/images/local-products.jpg"
                  alt="Produits locaux"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">🌱 Produits de Saison</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Profitez de nos deals sur les fruits et légumes de saison pour une fraîcheur optimale et des prix encore plus attractifs !
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                  <span>Mangues</span>
                  <span className="text-green-600 font-semibold">En saison</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span>Tomates</span>
                  <span className="text-green-600 font-semibold">En saison</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span>Oignons</span>
                  <span className="text-green-600 font-semibold">En saison</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Pastèques</span>
                  <span className="text-green-600 font-semibold">En saison</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">⭐ Top Catégories</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Les catégories les plus populaires ce mois-ci
              </p>
              <div className="space-y-4">
                {topCategories.map((category, index) => (
                  <div key={category.slug} className="flex items-center gap-4">
                    <div className={`bg-gradient-to-br ${rankColors[index]} text-white w-12 h-12 rounded-lg flex items-center justify-center font-bold`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{category.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {category.deals} {category.deals > 1 ? 'deals actifs' : 'deal actif'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-2xl p-8 md:p-12 text-center">
            <h2 className="mb-4 text-white">Trouvez votre prochain deal !</h2>
            <p className="text-lg mb-8 opacity-90">
              Explorez tous nos deals actifs et rejoignez des milliers de personnes qui économisent sur leurs courses
            </p>
            <Link href="/deals" className="btn btn-lg bg-white text-primary hover:bg-gray-100 font-medium">
              Voir tous les deals
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Categories;
