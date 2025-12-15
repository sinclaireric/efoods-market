import { getDeal, getDeals } from "@/lib/supabase";
import ImageFallback from "@/helpers/ImageFallback";
import DealCard from "@/components/DealCard";
import Social from "@/components/Social";
import config from "@/config/config.json";
import { notFound } from "next/navigation";

export const generateMetadata = async (props: { params: Promise<{ id: string }> }) => {
    const params = await props.params;
    const deal = await getDeal(params.id);
    if (!deal) return notFound();
    return {
        title: deal.title,
        description: deal.description || `${deal.product?.name} - Deal groupé`,
    };
};

const DealPage = async (props: { params: Promise<{ id: string }> }) => {
    const params = await props.params;
    const deal = await getDeal(params.id);

    if (!deal) {
        notFound();
    }

    const { currencySymbol } = config.shopify;
    const progress = Math.min((deal.current_subscribers / deal.min_subscribers) * 100, 100);
    const discountPercentage = Math.round(
        ((deal.normal_price - deal.discounted_price) / deal.normal_price) * 100
    );

    // Get related deals (same category)
    const allDeals = await getDeals();
    const relatedDeals = allDeals
        .filter(
            (d) =>
                d.id !== deal.id &&
                d.product?.category?.id === deal.product?.category?.id
        )
        .slice(0, 3);

    return (
        <>
            <section className="md:section-sm">
                <div className="container">
                    <div className="row justify-center">
                        {/* Product Image */}
                        <div className="col-10 md:col-8 lg:col-6">
                            {deal.product?.image_url && deal.product.image_url.trim() !== "" ? (
                                <ImageFallback
                                    src={deal.product.image_url}
                                    alt={deal.title}
                                    className="w-full rounded-md object-cover shadow-sm"
                                    width={600}
                                    height={600}
                                    fallback="/images/no-image.png"
                                />
                            ) : (
                                <div className="w-full h-[600px] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-md flex items-center justify-center text-gray-400 dark:text-gray-500">
                                    <div className="text-center">
                                        <svg className="mx-auto h-24 w-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <p className="text-lg">Aucune image disponible</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Deal Details */}
                        <div className="col-10 md:col-8 lg:col-5 md:ml-7 py-6 lg:py-0">
                            <h1 className="text-3xl md:h2 mb-2 md:mb-6">{deal.title}</h1>

                            {/* Pricing */}
                            <div className="flex gap-2 items-center mb-6">
                                <h4 className="text-text-light dark:text-darkmode-text-light max-md:h2">
                                    {currencySymbol} {deal.discounted_price.toLocaleString()}
                                </h4>
                                <s className="text-text-light max-md:h3 dark:text-darkmode-text-light">
                                    {currencySymbol} {deal.normal_price.toLocaleString()}
                                </s>
                                <span className="ml-3 bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded">
                                    -{discountPercentage}%
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-8 p-6 bg-light dark:bg-darkmode-light rounded-md border border-border">
                                <div className="flex justify-between text-sm mb-2 font-medium">
                                    <span>{deal.current_subscribers} participants</span>
                                    <span className="text-gray-500">Objectif: {deal.min_subscribers}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700 mb-3">
                                    <div
                                        className="bg-primary h-4 rounded-full transition-all duration-500"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                                <p className="text-sm text-center">
                                    {deal.current_subscribers >= deal.min_subscribers
                                        ? "🎉 Deal actif ! Rejoignez maintenant."
                                        : `🔥 ${deal.min_subscribers - deal.current_subscribers} personnes manquantes pour activer ce deal !`}
                                </p>
                            </div>

                            {/* Description */}
                            {deal.description && (
                                <div className="mb-6">
                                    <h5 className="max-md:text-base mb-3">Description</h5>
                                    <p className="text-text-light dark:text-darkmode-text-light leading-relaxed">
                                        {deal.description}
                                    </p>
                                </div>
                            )}

                            {/* Deal Info */}
                            <div className="mb-6 space-y-3">
                                <div className="flex items-center gap-2 text-sm">
                                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <span>
                                        Se termine le:{" "}
                                        <strong>{new Date(deal.end_date).toLocaleDateString("fr-FR")}</strong>
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                                    </svg>
                                    <span>
                                        Paiement: <strong>{deal.payment_type === "advance" ? "À l'avance" : "À la livraison"}</strong>
                                    </span>
                                </div>
                                {deal.available_quantity && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                                        </svg>
                                        <span>
                                            Stock disponible: <strong>{deal.available_quantity} {deal.unit}</strong>
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Delivery Options */}
                            {deal.delivery_options && deal.delivery_options.length > 0 && (
                                <div className="mb-8">
                                    <h5 className="max-md:text-base mb-3">Options de livraison</h5>
                                    <div className="space-y-2">
                                        {deal.delivery_options.map((option) => (
                                            <div
                                                key={option.id}
                                                className="flex items-center justify-between p-3 bg-light dark:bg-darkmode-light rounded-md border border-border"
                                            >
                                                <div>
                                                    <p className="font-medium">
                                                        {new Date(option.delivery_date).toLocaleDateString("fr-FR")}
                                                    </p>
                                                    {option.delivery_location && (
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                                            {option.delivery_location}
                                                        </p>
                                                    )}
                                                </div>
                                                {option.available_slots && (
                                                    <span className="text-sm text-gray-500">
                                                        {option.available_slots} places
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Join Button */}
                            <button className="btn btn-primary w-full mb-6 py-3 text-lg">
                                Rejoindre ce deal groupé
                            </button>

                            {/* Delivery Info */}
                            <div className="mb-8">
                                <p className="p-2 max-md:text-sm rounded-md bg-light dark:bg-darkmode-light inline">
                                    📦 Livraison selon l'option choisie
                                </p>
                            </div>

                            <hr className="my-6 border border-border dark:border-border/40" />

                            {/* Share */}
                            <div className="flex gap-3 items-center mb-6">
                                <h5 className="max-md:text-base">Partager:</h5>
                                <Social socialName={deal.title} className="social-icons" />
                            </div>

                            {/* Category */}
                            {deal.product?.category && (
                                <div className="flex gap-3 items-center">
                                    <h5 className="max-md:text-base">Catégorie:</h5>
                                    <a
                                        href={`/deals?category=${deal.product.category.slug}`}
                                        className="px-3 py-1 bg-light dark:bg-darkmode-light rounded-full text-sm hover:bg-primary hover:text-white transition"
                                    >
                                        {deal.product.category.name}
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Deals */}
            {relatedDeals.length > 0 && (
                <section className="section">
                    <div className="container">
                        <div className="text-center mb-6 md:mb-14">
                            <h2 className="mb-2">Deals similaires</h2>
                            <p className="md:h5">Découvrez d'autres offres dans la même catégorie</p>
                        </div>
                        <div className="row">
                            {relatedDeals.map((relatedDeal) => (
                                <div key={relatedDeal.id} className="col-12 md:col-6 lg:col-4 mb-6">
                                    <DealCard deal={relatedDeal} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
};

export default DealPage;
