"use client";

import ImageFallback from "@/helpers/ImageFallback";
import { Product } from "@/lib/shopify/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  HiOutlineArrowNarrowLeft,
  HiOutlineArrowNarrowRight,
} from "react-icons/hi";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import LoadingCategory from "./loadings/skeleton/SkeletonCategory";

const CollectionsSlider = ({ products }: { products: Product[] }) => {
  const [_, setInit] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [productsData, setProductsData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    setProductsData(products);
    setLoading(false);
  }, [products]);

  if (loading) {
    return <LoadingCategory />;
  }

  if (!productsData || productsData.length === 0) {
    return null;
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Swiper
        modules={[Pagination, Navigation]}
        // navigation={true}
        slidesPerView={2}
        spaceBetween={10}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        //trigger a re-render by updating the state on swiper initialization
        onInit={() => setInit(true)}
      >
        {productsData.map((item: Product) => {
          const image = item.featuredImage || item.images?.[0];
          return (
            <SwiperSlide key={item.handle}>
              <div className="text-center relative group">
                {image && (
                  <div className="overflow-hidden rounded-md">
                    <img
                      src={image.url}
                      width={424}
                      height={306}
                      alt={item.title}
                      className="h-[150px] md:h-[250px] lg:h-[306px] object-cover w-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="py-6">
                  <h3 className="mb-2 font-medium h4">
                    <Link
                      className="after:absolute after:inset-0"
                      href={`/products/${item.handle}`}
                    >
                      {item.title}
                    </Link>
                  </h3>
                  {item.priceRange && (
                    <p className="text-text-light dark:text-darkmode-text-light text-xs md:text-xl">
                      {item.priceRange.minVariantPrice.amount} {item.priceRange.minVariantPrice.currencyCode}
                    </p>
                  )}
                </div>
              </div>
            </SwiperSlide>
          );
        })}

        <div
          className={`hidden md:block w-full absolute top-[33%] z-10 px-4 text-text-dark ${isHovered
            ? "opacity-100 transition-opacity duration-300 ease-in-out"
            : "opacity-0 transition-opacity duration-300 ease-in-out"
            }`}
        >
          <div
            ref={prevRef}
            className="p-2 lg:p-3 rounded-md bg-body cursor-pointer shadow-sm absolute left-4"
          >
            <HiOutlineArrowNarrowLeft size={24} />
          </div>
          <div
            ref={nextRef}
            className="p-2 lg:p-3 rounded-md bg-body cursor-pointer shadow-sm absolute right-4"
          >
            <HiOutlineArrowNarrowRight size={24} />
          </div>
        </div>
      </Swiper>
    </div>
  );
};

export default CollectionsSlider;
