import { getDealCategories } from "@/lib/supabase";
import Link from "next/link";

const CategoryNavBar = async () => {
    const categories = await getDealCategories();

    if (!categories || categories.length === 0) {
        return null;
    }

    return (
        <div className="border-b border-border py-3 hidden lg:block">
            <div className="container">
                <ul className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold uppercase text-text-dark dark:text-white">
                    {categories.map((category) => (
                        <li key={category.id} className="group relative">
                            <Link
                                href={`/deals?c=${category.slug}`}
                                className="hover:text-primary transition-colors flex items-center gap-1"
                            >
                                {category.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CategoryNavBar;
