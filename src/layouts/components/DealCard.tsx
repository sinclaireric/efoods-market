import { Deal } from "@/lib/supabase";
import ImageFallback from "@/helpers/ImageFallback";
import Link from "next/link";

const DealCard = ({ deal }: { deal: Deal }) => {
    const progress = Math.min((deal.current_subscribers / deal.min_subscribers) * 100, 100);

    return (
        <div className="group rounded-md bg-white dark:bg-darkmode-theme-light shadow p-4 transition-all hover:shadow-lg h-full flex flex-col">
            <div className="relative mb-4 overflow-hidden rounded-md h-[200px] w-full">
                {deal.product?.image_url && deal.product.image_url.trim() !== "" ? (
                    <ImageFallback
                        src={deal.product.image_url}
                        alt={deal.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        width={400}
                        height={300}
                        fallback="/images/no-image.png"
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center text-gray-400 dark:text-gray-500">
                        <div className="text-center">
                            <svg className="mx-auto h-12 w-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-sm">Aucune image</p>
                        </div>
                    </div>
                )}
                <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                    -{Math.round(((deal.normal_price - deal.discounted_price) / deal.normal_price) * 100)}%
                </div>
            </div>

            <h3 className="text-lg text mb-2 flex-grow">
                <Link href={`/deals/${deal.id}`} className="hover:text-primary transition-colors">
                    {deal.title}
                </Link>
            </h3>

            <div className="flex flex-col  justify-between mb-3">
                <div>
                    <span className="text-gray-400 line-through text-sm mr-2">{deal.normal_price.toLocaleString()} FCFA</span>
                    <span className="text-primary font-bold text-lg">{deal.discounted_price.toLocaleString()} FCFA</span>
                </div>
                <div className="text-xs text-gray-500">
                    Fin: {new Date(deal.end_date).toLocaleDateString('fr-FR')}
                </div>
            </div>

            <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                    <span>{deal.current_subscribers} achetés</span>
                    <span>Objectif: {deal.min_subscribers}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                    <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            <Link href={`/deals/${deal.id}`} className="btn btn-outline-primary w-full block text-center mt-auto">
                Voir le deal
            </Link>
        </div>
    );
};

export default DealCard;
