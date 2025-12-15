"use client";

import DealCard from "@/layouts/components/DealCard";
import SkeletonCards from "@/components/loadings/skeleton/SkeletonCards";
import { defaultSort, sorting } from "@/lib/constants";
import { getAllDeals } from "@/lib/supabase";
import { Deal } from "@/lib/supabase/types";
import { useEffect, useRef, useState } from "react";
import { BiLoaderAlt } from "react-icons/bi";

const DealCardView = ({ searchParams }: { searchParams: any }) => {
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
            <div className="row" ref={targetElementRef}>
                {data.deals.length > 0 ? (
                    data.deals.map((deal) => (
                        <div key={deal.id} className="col-12 md:col-6 lg:col-4 mb-6">
                            <DealCard deal={deal} />
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center py-10">
                        <p className="text-lg text-gray-500">Aucun deal trouvé.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default DealCardView;
