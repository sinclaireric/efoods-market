"use client";

import { Product } from "@/lib/shopify/types";
import Link from "next/link";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const HeroSlider = ({ products }: { products: Product[] }) => {
  const staticSlides = [
    {
      id: "intro-1",
      type: "intro",
      description: "Rejoignez des groupes d'achat et profitez de prix imbattables",
      link: "/deals",
      buttonText: "Découvrir les deals"
    },
    {
      id: "deal-1",
      type: "deal",
      productName: "Crevettes tigres - 100Kg",
      normalPrice: 4500,
      discountedPrice: 3500,
      image: "/images/crevette.png",
      dealId: "deal-1",
      savings: "22% d'économie"
    },
    {
      id: "deal-2",
      type: "deal",
      productName: "Viande de bœuf - 125kg",
      normalPrice: 3500,
      discountedPrice: 2800,
      image: "/images/viande.png",
      dealId: "deal-2",
      savings: "25% d'économie"
    },
    {
      id: "deal-3",
      type: "deal",
      productName: "Poulet fermier de 2.5kg - 100 unités",
      normalPrice: 4500,
      discountedPrice: 4000,
      image: "/images/poulet.png",
      dealId: "deal-3",
      savings: "11% d'économie"
    },
    {
      id: "deal-3",
      type: "deal",
      productName: "Poisson bar de mer - 50kg",
      normalPrice: 5000,
      discountedPrice: 4000,
      image: "/images/poisson.png",
      dealId: "deal-3",
      savings: "20% d'économie"
    }
  ];

  return (
    <>
      <Swiper
        pagination={{
          clickable: true,
          bulletClass: "banner-pagination-bullet",
          bulletActiveClass: "banner-pagination-bullet-active",
        }}
        modules={[Pagination]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
      >
        {staticSlides.map((item) => (
          <SwiperSlide key={item.id}>
            {item.type === "intro" ? (
              // Premier slide - Intro avec vidéo
              <div className="row items-center px-7 xl:px-16">
                <div className="sm:col-12 lg:col-6 order-2 lg:order-0">
                  <div className="text-center py-10 lg:py-0">
                    <h1 className="mb-4 mt-4 lg:mb-8 text-4xl lg:text-5xl font-bold">
                      {item.description}
                    </h1>
                    {item.link && (
                      <Link
                        className="btn mt-2 btn-lg btn-primary font-medium"
                        href={item.link}
                      >
                        {item.buttonText}
                      </Link>
                    )}
                  </div>
                </div>

                <div className="sm:col-12 lg:col-6">
                  <video
                    className="mx-auto w-[388px] lg:w-full rounded-lg"
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source src="/images/herovideo.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            ) : (
              // Slides de deals
              <div className="row items-center px-7 xl:px-16">
                <div className="sm:col-12 lg:col-6 order-2 lg:order-0">
                  <div className="text-center lg:text-left py-10 lg:py-0">
                    <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                      {item.savings}
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                      {item.productName}
                    </h2>
                    
                    <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
                      <span className="text-gray-400 line-through text-2xl">
                        {item.normalPrice?.toLocaleString()} FCFA
                      </span>
                      <span className="text-primary font-bold text-3xl lg:text-4xl">
                        {item.discountedPrice?.toLocaleString()} FCFA
                      </span>
                    </div>

                    <Link
                      className="btn btn-sm md:btn-lg btn-primary font-medium"
                      href={`/deals/${item.dealId}`}
                    >
                      Voir le deal
                    </Link>
                  </div>
                </div>

                <div className="sm:col-12 lg:col-6">
                  <div className="relative w-full h-[300px] lg:h-[400px] rounded-lg overflow-hidden">
                    <Image
                      src={item.image || "/images/bg.jpg"}
                      alt={item.productName || "Product"}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default HeroSlider;
