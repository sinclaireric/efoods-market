"use client";

import SkeletonCards from "@/components/loadings/skeleton/SkeletonCards";
import config from "@/config/config.json";
import ImageFallback from "@/helpers/ImageFallback";
import { defaultSort, sorting } from "@/lib/constants";
import { getAllDeals } from "@/lib/supabase";
import { Deal } from "@/lib/supabase/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const DealListView = ({ searchParams }: { searchParams: any }) => {
    const { currencySymbol } = config.shopify;
    const [isLoading, setIsLoading] = useState(true);
    const targetElementRef = useRef<HTMLDivElement>(null);
    const [data, setData] = useState<{
        deals: Deal[];
    }>({
        deals: [],
    });

    const {
        sort,
        c: category,
        p: product,
        minPrice,
        maxPrice,
    } = searchParams as {
        [key: string]: string;
    };

    const { sortKey, reverse } =
        sorting.find((item) => item.slug === sort) || defaultSort;

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);

            try {
                let dealsData = await getAllDeals();

                // Filter by category if specified
                if (category && category !== "all") {
                    dealsData = dealsData.filter((deal) => deal.product?.category?.slug === category);
                }

                // Filter by product if specified
                if (product) {
                    const products = Array.isArray(product) ? product : [product];
                    dealsData = dealsData.filter((deal) =>
                        products.some((p) =>
                            deal.product?.name.toLowerCase().includes(p.toLowerCase().replace(/-/g, ' '))
                        )
                    );
                }

                // Filter by price range
                if (minPrice || maxPrice) {
                    dealsData = dealsData.filter((deal) => {
                        const price = deal.discounted_price;
                        if (minPrice && price < parseFloat(minPrice)) return false;
                        if (maxPrice && price > parseFloat(maxPrice)) return false;
                        return true;
                    });
                }

                // Sort deals
                dealsData = dealsData.sort((a, b) => {
                    if (sortKey === "CREATED_AT") {
                        const dateA = new Date(a.created_at).getTime();
                        const dateB = new Date(b.created_at).getTime();
                        return reverse ? dateB - dateA : dateA - dateB;
                    }
                    if (sortKey === "PRICE") {
                        return reverse
                            ? b.discounted_price - a.discounted_price
                            : a.discounted_price - b.discounted_price;
                    }
                    if (sortKey === "BEST_SELLING") {
                        // Tri par nombre de participants (popularité)
                        return reverse
                            ? a.current_subscribers - b.current_subscribers
                            : b.current_subscribers - a.current_subscribers;
                    }
                    return 0;
                });

                setData({ deals: dealsData });
            } catch (error) {
                console.error("Error fetching deals:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [category, product, minPrice, maxPrice, sortKey, reverse]);

    if (isLoading) {
        return <SkeletonCards />;
    }

    return (
        <>
            <div ref={targetElementRef}>
                {data.deals.length > 0 ? (
                    data.deals.map((deal) => {
                        const progress = Math.min(
                            (deal.current_subscribers / deal.min_subscribers) * 100,
                            100
                        );
                        const discountPercentage = Math.round(
                            ((deal.normal_price - deal.discounted_price) / deal.normal_price) * 100
                        );

                        return (
                            <div
                                key={deal.id}
                                className="row justify-between gap-y-4 items-center border border-border dark:border-border/40 rounded p-4 md:p-6 mb-6 bg-white dark:bg-darkmode-theme-light hover:shadow-lg transition-shadow"
                            >
                                <div className="col-3 lg:col-2">
                                    <Link href={`/deals/${deal.id}`}>
                                        {deal.product?.image_url && deal.product.image_url.trim() !== "" ? (
                                            <ImageFallback
                                                src={deal.product.image_url}
                                                alt={deal.title}
                                                className="w-full h-[120px] object-cover rounded"
                                                width={150}
                                                height={120}
                                                fallback="/images/no-image.png"
                                            />
                                        ) : (
                                            <div className="w-full h-[120px] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded flex items-center justify-center text-gray-400 dark:text-gray-500">
                                                <div className="text-center">
                                                    <svg className="mx-auto h-8 w-8 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    <p className="text-xs">Aucune image</p>
                                                </div>
                                            </div>
                                        )}
                                    </Link>
                                </div>

                                <div className="col-9 lg:col-7">
                                    <Link href={`/deals/${deal.id}`}>
                                        <h4 className="h5 mb-2 line-clamp-2">{deal.title}</h4>
                                    </Link>
                                    {deal.description && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                                            {deal.description}
                                        </p>
                                    )}
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-gray-500">
                                            {deal.current_subscribers} / {deal.min_subscribers} participants
                                        </span>
                                        <span className="text-gray-400">•</span>
                                        <span className="text-gray-500">
                                            Se termine le {new Date(deal.end_date).toLocaleDateString("fr-FR")}
                                        </span>
                                    </div>
                                </div>

                                <div className="col-12 lg:col-3 flex flex-col items-end justify-center">
                                    <div className="flex items-center gap-2 mb-2">
                                        <s className="text-gray-400 text-sm">
                                            {currencySymbol} {deal.normal_price.toLocaleString()}
                                        </s>
                                        <span className="text-primary font-bold text-xl">
                                            {currencySymbol} {deal.discounted_price.toLocaleString()}
                                        </span>
                                    </div>
                                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded mb-2">
                                        -{discountPercentage}%
                                    </span>
                                    <div className="w-full max-w-[200px] bg-gray-200 rounded-full h-2 mb-2">
                                        <div
                                            className="bg-primary h-2 rounded-full transition-all"
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                    <Link href={`/deals/${deal.id}`} className="btn btn-sm btn-primary mt-2">
                                        Voir le deal
                                    </Link>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center py-10">
                        <p className="text-lg text-gray-500">Aucun deal trouvé.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default DealListView;
