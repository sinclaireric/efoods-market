import DealLayouts from "@/components/deal/DealLayouts";
import { getAllDeals, getDealCategories } from "@/lib/supabase";
import { Deal, DealCategory } from "@/lib/supabase/types";
import DealCardView from "@/partials/DealCardView";
import DealFilters from "@/partials/DealFilters";
import DealListView from "@/partials/DealListView";
import { Suspense } from "react";
import SkeletonCards from "@/components/loadings/skeleton/SkeletonCards";

interface SearchParams {
    sort?: string;
    c?: string;
    p?: string;
    minPrice?: string;
    maxPrice?: string;
    layout?: string;
}

const ShowDeals = async ({
    searchParams,
}: {
    searchParams: SearchParams;
}) => {
    const { c: category, p: product, minPrice, maxPrice, layout } = searchParams;

    // Fetch all deals and categories
    const allDeals = await getAllDeals();
    const categories = await getDealCategories();

    // Get unique products from ALL deals
    const uniqueProducts: { name: string; dealCount: number }[] = [];
    const productMap = new Map<string, number>();

    allDeals.forEach((deal) => {
        if (deal.product?.name) {
            productMap.set(
                deal.product.name,
                (productMap.get(deal.product.name) || 0) + 1
            );
        }
    });

    productMap.forEach((count, name) => {
        uniqueProducts.push({ name, dealCount: count });
    });

    // Calculate max price from ALL deals
    const calculatedMaxPrice = Math.max(...allDeals.map((deal) => deal.discounted_price));
    const maxPriceData = {
        amount: calculatedMaxPrice.toString(),
        currencyCode: "XAF",
    };

    // Filter deals based on search params
    let filteredDeals = [...allDeals];

    if (category && category !== "all") {
        filteredDeals = filteredDeals.filter(
            (deal) => deal.product?.category?.slug === category
        );
    }

    if (product) {
        const products = Array.isArray(product) ? product : [product];
        filteredDeals = filteredDeals.filter((deal) =>
            products.some((p) =>
                deal.product?.name.toLowerCase().includes(p.toLowerCase().replace(/-/g, ' '))
            )
        );
    }

    if (minPrice || maxPrice) {
        filteredDeals = filteredDeals.filter((deal) => {
            const price = deal.discounted_price;
            if (minPrice && price < parseFloat(minPrice)) return false;
            if (maxPrice && price > parseFloat(maxPrice)) return false;
            return true;
        });
    }

    // Count deals per category using ALL deals (not filtered)
    const categoriesWithCounts = categories.map((cat) => {
        const count = allDeals.filter((deal) => deal.product?.category?.slug === cat.slug).length;
        return { category: cat, count };
    });

    // Count deals per product based on current filters
    const productsWithCounts = uniqueProducts.map((prod) => {
        const count = filteredDeals.filter(
            (deal) => deal.product?.name === prod.name
        ).length;
        return { product: prod.name, dealCount: count };
    });

    return (
        <>
            <Suspense>
                <DealLayouts
                    categories={categories}
                    products={uniqueProducts}
                    maxPriceData={maxPriceData}
                    productsWithCounts={productsWithCounts}
                    categoriesWithCounts={categoriesWithCounts}
                />
            </Suspense>

            <div className="container">
                <div className="row">
                    <div className="col-3 hidden lg:block -mt-14">
                        <Suspense>
                            <DealFilters
                                categories={categories}
                                products={uniqueProducts}
                                maxPriceData={maxPriceData}
                                productsWithCounts={productsWithCounts}
                                categoriesWithCounts={categoriesWithCounts}
                            />
                        </Suspense>
                    </div>

                    <div className="col-12 lg:col-9">
                        {layout === "list" ? (
                            <DealListView searchParams={searchParams} />
                        ) : (
                            <DealCardView searchParams={searchParams} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

const DealsListPage = async (props: { searchParams: Promise<SearchParams> }) => {
    const searchParams = await props.searchParams;

    return (
        <>
            <Suspense fallback={<SkeletonCards />}>
                <ShowDeals searchParams={searchParams} />
            </Suspense>
        </>
    );
};

export default DealsListPage;
