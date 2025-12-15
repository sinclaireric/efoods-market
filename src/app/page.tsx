import { getDeals } from "@/lib/supabase";
import DealCard from "@/layouts/components/DealCard";
import DeliverySteps from "@/layouts/components/DeliverySteps";
import AboutSection from "@/layouts/components/AboutSection";
import ShopsAndDistinctions from "@/layouts/components/ShopsAndDistinctions";
import HeroSlider from "@/layouts/components/HeroSlider";
import config from "@/config/config.json";
import { getListPage } from "@/lib/contentParser";
import { getCollectionProducts } from "@/lib/shopify";
import CallToAction from "@/partials/CallToAction";
import SeoMeta from "@/partials/SeoMeta";
import { Suspense } from "react";

const { collections } = config.shopify;

const ShowHeroSlider = async () => {
  const sliderImages = await getCollectionProducts({
    collection: collections.hero_slider,
  });
  const { products } = sliderImages;
  return <HeroSlider products={products} />;
};

const ShowDeals = async () => {
  const deals = await getDeals();

  if (!deals || deals.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-lg text-gray-500">No active deals at the moment. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="row">
      {deals.map((deal) => (
        <div key={deal.id} className="col-12 md:col-6 lg:col-3 mb-6">
          <DealCard deal={deal} />
        </div>
      ))}
    </div>
  );
};

const Home = () => {
  const callToAction = getListPage("sections/call-to-action.md");

  return (
    <>
      <SeoMeta />
      <section>
        <div className="container">
          <div className="bg-gradient py-10 rounded-md">
            <Suspense>
              <ShowHeroSlider />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Active Deals Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-6 md:mb-14">
            <h2>Active Group Deals</h2>
            <p className="md:h5">Join a group and save big on premium food!</p>
          </div>
          <Suspense fallback={<div className="text-center">Loading deals...</div>}>
            <ShowDeals />
          </Suspense>
          <div className="text-center mt-8">
            <a href="/deals" className="btn btn-primary">
              Voir tous les deals
            </a>
          </div>
        </div>
      </section>

      {/* Delivery Steps Section */}
      <DeliverySteps />

    
      <AboutSection />

  {/*
      <ShopsAndDistinctions />
*/}
      <CallToAction data={callToAction} />
    </>
  );
};

export default Home;
