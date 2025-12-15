"use client";

import RangeSlider from "@/components/rangeSlider/RangeSlider";
import { createUrl } from "@/lib/utils";
import { DealCategory } from "@/lib/supabase/types";
import { slugify } from "@/lib/utils/textConverter";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { BsCheckLg } from "react-icons/bs";

const DealFilters = ({
    categories,
    products,
    maxPriceData,
    productsWithCounts,
    categoriesWithCounts,
}: {
    categories: DealCategory[];
    products: { name: string; dealCount: number }[];
    maxPriceData: { amount: string; currencyCode: string };
    productsWithCounts: { product: string; dealCount: number }[];
    categoriesWithCounts: { category: DealCategory; count: number }[];
}) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const selectedProducts = searchParams.getAll("p");
    const selectedCategory = searchParams.get("c");

    const handleProductClick = (name: string) => {
        const slugName = slugify(name.toLowerCase());
        const newParams = new URLSearchParams(searchParams.toString());

        const currentProducts = newParams.getAll("p");

        if (currentProducts.includes(slugName)) {
            newParams.delete("p", slugName);
        } else {
            newParams.append("p", slugName);
        }
        router.push(createUrl("/deals", newParams), { scroll: false });
    };

    const handleCategoryClick = (slug: string) => {
        const newParams = new URLSearchParams(searchParams.toString());

        if (slug === selectedCategory) {
            newParams.delete("c");
        } else {
            newParams.set("c", slug);
        }
        router.push(createUrl("/deals", newParams), { scroll: false });
    };

    return (
        <div>
            <div>
                <h5 className="mb-2 lg:text-xl">Fourchette de prix</h5>
                <hr className="border-border dark:border-darkmode-border" />
                <div className="pt-4">
                    <Suspense>
                        <RangeSlider maxPriceData={maxPriceData} />
                    </Suspense>
                </div>
            </div>

            <div>
                <h5 className="mb-2 mt-4 lg:mt-6 lg:text-xl">Catégories de Deals</h5>
                <hr className="border-border dark:border-darkmode-border" />
                <ul className="mt-4 space-y-4">
                    {categories.map((category) => (
                        <li
                            key={category.id}
                            className={`flex items-center justify-between cursor-pointer ${selectedCategory === category.slug
                                ? "text-text-dark dark:text-darkmode-text-dark font-semibold"
                                : "text-text-light dark:text-darkmode-text-light"
                                }`}
                            onClick={() => handleCategoryClick(category.slug)}
                        >
                            {category.name}{" "}
                            <span>
                                ({categoriesWithCounts.find((c) => c.category.id === category.id)?.count || 0})
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            {products && products.length > 0 && (
                <div>
                    <h5 className="mb-2 mt-8 lg:mt-10 lg:text-xl">Produits</h5>
                    <hr className="border-border dark:border-darkmode-border" />
                    <ul className="mt-4 space-y-4">
                        {products.map((product) => (
                            <li
                                key={product.name}
                                className={`flex items-center justify-between cursor-pointer text-text-light dark:text-darkmode-text-light`}
                                onClick={() => handleProductClick(product.name)}
                            >
                                <span>
                                    {productsWithCounts.length > 0
                                        ? `${product.name} (${productsWithCounts.find(
                                            (p) => p.product === product.name,
                                        )?.dealCount || 0
                                        })`
                                        : `${product.name} (${product.dealCount})`}
                                </span>
                                <div className="h-4 w-4 rounded-sm flex items-center justify-center border border-border dark:border-border/40">
                                    {selectedProducts.map((p, i) =>
                                        slugify(product.name.toLowerCase()) === p ? (
                                            <span key={i}>
                                                <BsCheckLg size={16} />
                                            </span>
                                        ) : null,
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default DealFilters;
