"use server";
import { supabase } from './client';
import {
    Collection,
    Connection,
    Image,
    Page,
    PageInfo,
    Product,
    ProductVariant,
    SEO,
    ShopifyProduct,
    Money
} from '../shopify/types';

export type {
    Collection,
    Connection,
    Image,
    Page,
    PageInfo,
    Product,
    ProductVariant,
    SEO,
    ShopifyProduct,
    Money
};

export type Category = {
    id: string;
    name: string;
    handle: string;
};

// Helper to format money
const formatMoney = (amount: number, currencyCode: string = 'USD'): Money => ({
    amount: amount.toString(),
    currencyCode,
});

// Helper to reshape Supabase product to Shopify Product type
const reshapeProduct = (product: any): Product => {
    if (!product) return undefined as any;

    // Get price from first variant's money_amount
    const price = product.variants?.[0]?.calculated_price?.calculated_amount || 0;
    const currency = product.variants?.[0]?.calculated_price?.currency_code || 'USD';

    return {
        id: product.id,
        handle: product.handle,
        availableForSale: product.status === 'published',
        title: product.title,
        description: product.description || '',
        descriptionHtml: product.description || '',
        options: product.options?.map((opt: any) => ({
            id: opt.id,
            name: opt.title,
            values: opt.values?.map((v: any) => ({
                value: v.value,
                id: v.id
            })) || []
        })) || [],
        priceRange: {
            maxVariantPrice: formatMoney(price, currency),
            minVariantPrice: formatMoney(price, currency)
        },
        compareAtPriceRange: {
            maxVariantPrice: formatMoney(price, currency)
        },
        vendor: product.type?.value || 'Default',
        collections: { edges: [] },
        variants: product.variants?.map((v: any) => ({
            id: v.id,
            title: v.title || 'Default',
            availableForSale: v.inventory_quantity > 0 || v.allow_backorder,
            selectedOptions: v.options?.map((opt: any) => ({
                name: opt.option?.title || 'Option',
                value: opt.value
            })) || [],
            price: formatMoney(
                v.calculated_price?.calculated_amount || 0,
                v.calculated_price?.currency_code || 'USD'
            )
        })) || [],
        featuredImage: {
            url: product.thumbnail || 'https://placehold.co/600x400/333/fff?text=Product',
            altText: product.title,
            width: 600,
            height: 400
        },
        images: product.images?.map((img: any) => ({
            url: img.url,
            altText: product.title,
            width: 600,
            height: 400
        })) || [{
            url: product.thumbnail || 'https://placehold.co/600x400/333/fff?text=Product',
            altText: product.title,
            width: 600,
            height: 400
        }],
        seo: {
            title: product.title,
            description: product.description || ''
        },
        tags: product.tags?.map((t: any) => t.value) || [],
        updatedAt: product.updated_at
    };
};

export async function getProducts({
    query,
    reverse,
    sortKey,
    cursor
}: {
    query?: string;
    reverse?: boolean;
    sortKey?: string;
    cursor?: string;
}): Promise<{ pageInfo: PageInfo; products: Product[] }> {
    let queryBuilder = supabase
        .from('product')
        .select(`
      *,
      variants:product_variant!inner (
        *,
        calculated_price:price_set!inner (
          calculated_amount:money_amount!inner (
            amount,
            currency_code
          )
        ),
        options:product_variant_option (
          *,
          option:product_option (
            title
          )
        )
      ),
      options:product_option (
        *,
        values:product_option_value (
          id,
          value
        )
      ),
      images:image (
        url
      ),
      type:product_type (
        value
      ),
      tags:product_tag (
        value
      )
    `)
        .eq('status', 'published');

    if (query) {
        queryBuilder = queryBuilder.ilike('title', `%${query}%`);
    }

    if (sortKey === 'CREATED_AT') {
        queryBuilder = queryBuilder.order('created_at', { ascending: !reverse });
    } else {
        queryBuilder = queryBuilder.order('created_at', { ascending: !reverse });
    }

    const { data, error } = await queryBuilder;

    if (error) {
        console.error('Error fetching products:', error);
        return {
            pageInfo: {
                hasNextPage: false,
                hasPreviousPage: false,
                endCursor: ''
            },
            products: []
        };
    }

    const products = data.map(reshapeProduct);

    return {
        pageInfo: {
            hasNextPage: false,
            hasPreviousPage: false,
            endCursor: ''
        },
        products
    };
}

export async function getProduct(handle: string): Promise<Product | undefined> {
    const { data, error } = await supabase
        .from('product')
        .select(`
      *,
      variants:product_variant!inner (
        *,
        calculated_price:price_set!inner (
          calculated_amount:money_amount!inner (
            amount,
            currency_code
          )
        ),
        options:product_variant_option (
          *,
          option:product_option (
            title
          )
        )
      ),
      options:product_option (
        *,
        values:product_option_value (
          id,
          value
        )
      ),
      images:image (
        url
      ),
      type:product_type (
        value
      ),
      tags:product_tag (
        value
      )
    `)
        .eq('handle', handle)
        .eq('status', 'published')
        .single();

    if (error) {
        console.error('Error fetching product:', error);
        return undefined;
    }

    return reshapeProduct(data);
}

export async function getCollections(): Promise<Collection[]> {
    const { data, error } = await supabase
        .from('product_collection')
        .select('*');

    if (error) {
        console.error('Error fetching collections:', error);
        return [];
    }

    return data.map((c: any) => ({
        handle: c.handle,
        title: c.title,
        description: c.metadata?.description || '',
        seo: {
            title: c.title,
            description: c.metadata?.description || ''
        },
        updatedAt: c.updated_at,
        path: `/search/${c.handle}`
    }));
}

export async function getCollection(handle: string): Promise<Collection | undefined> {
    const { data, error } = await supabase
        .from('product_collection')
        .select('*')
        .eq('handle', handle)
        .single();

    if (error) {
        return undefined;
    }

    return {
        handle: data.handle,
        title: data.title,
        description: data.metadata?.description || '',
        seo: {
            title: data.title,
            description: data.metadata?.description || ''
        },
        updatedAt: data.updated_at,
        path: `/search/${data.handle}`
    };
}

export async function getCollectionProducts({
    collection,
    reverse,
    sortKey,
    filterCategoryProduct
}: {
    collection: string;
    reverse?: boolean;
    sortKey?: string;
    filterCategoryProduct?: any[];
}): Promise<{ pageInfo: PageInfo | null; products: Product[] }> {
    const { data: collectionData } = await supabase
        .from('product_collection')
        .select('id')
        .eq('handle', collection)
        .single();

    if (!collectionData) {
        return { pageInfo: null, products: [] };
    }

    let queryBuilder = supabase
        .from('product')
        .select(`
      *,
      variants:product_variant!inner (
        *,
        calculated_price:price_set!inner (
          calculated_amount:money_amount!inner (
            amount,
            currency_code
          )
        ),
        options:product_variant_option (
          *,
          option:product_option (
            title
          )
        )
      ),
      options:product_option (
        *,
        values:product_option_value (
          id,
          value
        )
      ),
      images:image (
        url
      ),
      type:product_type (
        value
      ),
      tags:product_tag (
        value
      )
    `)
        .eq('collection_id', collectionData.id)
        .eq('status', 'published');

    if (sortKey === 'CREATED_AT') {
        queryBuilder = queryBuilder.order('created_at', { ascending: !reverse });
    }

    const { data, error } = await queryBuilder;

    if (error) {
        console.error('Error fetching collection products:', error);
        return { pageInfo: null, products: [] };
    }

    const products = data.map(reshapeProduct);

    return {
        pageInfo: {
            hasNextPage: false,
            hasPreviousPage: false,
            endCursor: ''
        },
        products
    };
}

export async function getCategories(salesChannelId: string): Promise<Category[]> {
    const { data, error } = await supabase
        .from('product_category')
        .select('id, name, handle')
        .eq('sales_channel_id', salesChannelId);

    if (error) {
        console.error('Error fetching categories:', error);
        return [];
    }

    return data || [];
}

export async function getFeaturedCategoryProducts(salesChannelId: string): Promise<Product[]> {
    // 1. Get featured categories
    const { data: categories, error: catError } = await supabase
        .from('product_category')
        .select('id')
        .eq('is_featured', true)
        .eq('sales_channel_id', salesChannelId);

    if (catError) {
        console.error('Error fetching featured categories:', catError);
        return [];
    }

    if (!categories || categories.length === 0) {
        return [];
    }

    const categoryIds = categories.map(c => c.id);

    // 2. Get product IDs from join table
    const { data: productRelations, error: relError } = await supabase
        .from('product_category_product')
        .select('product_id')
        .in('product_category_id', categoryIds);

    if (relError) {
        console.error('Error fetching product relations:', relError);
        return [];
    }

    if (!productRelations || productRelations.length === 0) {
        return [];
    }

    const productIds = productRelations.map(p => p.product_id);

    // 3. Get products
    let queryBuilder = supabase
        .from('product')
        .select(`
      *,
      variants:product_variant!inner (
        *,
        calculated_price:price_set!inner (
          calculated_amount:money_amount!inner (
            amount,
            currency_code
          )
        ),
        options:product_variant_option (
          *,
          option:product_option (
            title
          )
        )
      ),
      options:product_option (
        *,
        values:product_option_value (
          id,
          value
        )
      ),
      images:image (
        url
      ),
      type:product_type (
        value
      ),
      tags:product_tag (
        value
      )
    `)
        .in('id', productIds)
        .eq('status', 'published');

    const { data: products, error: prodError } = await queryBuilder;

    if (prodError) {
        console.error('Error fetching featured products:', prodError);
        return [];
    }

    return products.map(reshapeProduct);
}

export type * from './types';
import { Deal, DealCategory } from './types';

export async function getDeals(): Promise<Deal[]> {
    const { data, error } = await supabase
        .from('deals')
        .select(`
      *,
      product:products(
        *,
        category:categories(*)
      ),
      delivery_options(*)
    `)
        .eq('status', 'open')
        .eq('is_featured', true)
        .order('end_date', { ascending: true })
        .limit(4);

    if (error) {
        console.error('Error fetching deals:', error);
        return [];
    }
    return data || [];
}

export async function getAllDeals(): Promise<Deal[]> {
    const { data, error } = await supabase
        .from('deals')
        .select(`
      *,
      product:products(
        *,
        category:categories(*)
      ),
      delivery_options(*)
    `)
        .eq('status', 'open')
        .order('end_date', { ascending: true });

    if (error) {
        console.error('Error fetching all deals:', error);
        return [];
    }
    return data || [];
}

export async function getDeal(id: string): Promise<Deal | null> {
    const { data, error } = await supabase
        .from('deals')
        .select(`
      *,
      product:products(
        *,
        category:categories(*)
      ),
      delivery_options(*)
    `)
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching deal:', error);
        return null;
    }
    return data;
}

export async function getDealCategories(): Promise<DealCategory[]> {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

    if (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
    return data || [];
}

export async function getDealCountsByCategory(): Promise<Record<string, number>> {
    const { data, error } = await supabase
        .from('deals')
        .select(`
            id,
            product:products(category_id)
        `)
        .eq('status', 'open');

    if (error) {
        console.error('Error fetching deal counts:', error);
        return {};
    }

    // Count deals per category
    const counts: Record<string, number> = {};
    data?.forEach((deal: any) => {
        const categoryId = deal.product?.category_id;
        if (categoryId) {
            counts[categoryId] = (counts[categoryId] || 0) + 1;
        }
    });

    return counts;
}

export async function getMenu(handle: string): Promise<{ title: string; path: string }[]> {
    if (handle === 'next-js-frontend-header-menu') {
        return [
            { title: 'All', path: '/search' },
            { title: 'Shirts', path: '/search/shirts' },
            { title: 'Stickers', path: '/search/stickers' }
        ];
    }
    if (handle === 'next-js-frontend-footer-menu') {
        return [
            { title: 'About', path: '/about' },
            { title: 'Terms', path: '/terms' },
            { title: 'Privacy', path: '/privacy' }
        ];
    }
    return [];
}

export async function getPages(): Promise<Page[]> {
    return [];
}

export async function getPage(handle: string): Promise<Page> {
    return {
        id: '1',
        title: 'Mock Page',
        handle,
        body: 'This is a mock page body.',
        bodySummary: 'Mock page summary',
        seo: { title: 'Mock Page', description: 'Mock Description' },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
}

export async function createCart(): Promise<any> {
    const { data, error } = await supabase.from('cart').insert({}).select().single();
    if (error) {
        console.warn('Failed to create cart in DB, returning mock', error);
        return {
            id: 'mock-cart-id',
            checkoutUrl: '',
            cost: {
                subtotalAmount: { amount: '0', currencyCode: 'USD' },
                totalAmount: { amount: '0', currencyCode: 'USD' },
                totalTaxAmount: { amount: '0', currencyCode: 'USD' }
            },
            lines: [],
            totalQuantity: 0
        };
    }
    return {
        id: data.id,
        checkoutUrl: '',
        cost: {
            subtotalAmount: { amount: '0', currencyCode: 'USD' },
            totalAmount: { amount: '0', currencyCode: 'USD' },
            totalTaxAmount: { amount: '0', currencyCode: 'USD' }
        },
        lines: [],
        totalQuantity: 0
    };
}

export async function addToCart(cartId: string, lines: { merchandiseId: string; quantity: number }[]): Promise<any> {
    return {
        id: cartId,
        checkoutUrl: '',
        cost: {
            subtotalAmount: { amount: '100', currencyCode: 'USD' },
            totalAmount: { amount: '100', currencyCode: 'USD' },
            totalTaxAmount: { amount: '0', currencyCode: 'USD' }
        },
        lines: lines.map(l => ({
            id: 'line-id',
            quantity: l.quantity,
            cost: { totalAmount: { amount: '100', currencyCode: 'USD' } },
            merchandise: {
                id: l.merchandiseId,
                title: 'Product',
                selectedOptions: [],
                product: {
                    title: 'Product',
                    featuredImage: {
                        url: 'https://placehold.co/600x400/333/fff',
                        altText: 'Product',
                        width: 600,
                        height: 400
                    }
                }
            }
        })),
        totalQuantity: lines.reduce((acc, l) => acc + l.quantity, 0)
    };
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<any> {
    return {
        id: cartId,
        checkoutUrl: '',
        cost: {
            subtotalAmount: { amount: '0', currencyCode: 'USD' },
            totalAmount: { amount: '0', currencyCode: 'USD' },
            totalTaxAmount: { amount: '0', currencyCode: 'USD' }
        },
        lines: [],
        totalQuantity: 0
    };
}

export async function updateCart(cartId: string, lines: { id: string; merchandiseId: string; quantity: number }[]): Promise<any> {
    return {
        id: cartId,
        checkoutUrl: '',
        cost: {
            subtotalAmount: { amount: '0', currencyCode: 'USD' },
            totalAmount: { amount: '0', currencyCode: 'USD' },
            totalTaxAmount: { amount: '0', currencyCode: 'USD' }
        },
        lines: [],
        totalQuantity: 0
    };
}

export async function getCart(cartId: string): Promise<any> {
    return {
        id: cartId,
        checkoutUrl: '',
        cost: {
            subtotalAmount: { amount: '0', currencyCode: 'USD' },
            totalAmount: { amount: '0', currencyCode: 'USD' },
            totalTaxAmount: { amount: '0', currencyCode: 'USD' }
        },
        lines: [],
        totalQuantity: 0
    };
}

export async function getProductRecommendations(productId: string): Promise<Product[]> {
    const { data, error } = await supabase
        .from('product')
        .select(`
      *,
      variants:product_variant!inner (
        *,
        calculated_price:price_set!inner (
          calculated_amount:money_amount!inner (
            amount,
            currency_code
          )
        ),
        options:product_variant_option (
          *,
          option:product_option (
            title
          )
        )
      ),
      options:product_option (
        *,
        values:product_option_value (
          id,
          value
        )
      ),
      images:image (
        url
      ),
      type:product_type (
        value
      ),
      tags:product_tag (
        value
      )
    `)
        .eq('status', 'published')
        .limit(4);

    if (error) return [];
    return data.map(reshapeProduct);
}

export async function getVendors({
    query,
    reverse,
    sortKey
}: {
    query?: string;
    reverse?: boolean;
    sortKey?: string;
} = {}): Promise<{ vendor: string; productCount: number }[]> {
    return [];
}

export async function getTags(): Promise<string[]> {
    return [];
}

export async function getHighestProductPrice(): Promise<{ amount: string; currencyCode: string } | null> {
    return null;
}

export async function createCustomer(input: any): Promise<any> {
    const { data, error } = await supabase.auth.signUp({
        email: input.email,
        password: input.password,
        options: {
            data: {
                firstName: input.firstName,
                lastName: input.lastName,
                acceptsMarketing: input.acceptsMarketing
            }
        }
    });

    if (error) {
        return {
            customer: null,
            customerCreateErrors: [{ code: error.status?.toString() || '400', message: error.message }]
        };
    }

    return {
        customer: {
            id: data.user?.id,
            firstName: input.firstName,
            lastName: input.lastName,
            email: input.email,
            acceptsMarketing: input.acceptsMarketing
        },
        customerCreateErrors: []
    };
}

export async function getCustomerAccessToken(input: any): Promise<any> {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: input.email,
        password: input.password
    });

    if (error) {
        return {
            token: null,
            customerLoginErrors: [{ code: error.status?.toString() || '400', message: error.message }]
        };
    }

    return {
        token: data.session?.access_token,
        customerLoginErrors: []
    };
}

export async function getUserDetails(accessToken: string): Promise<any> {
    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error) {
        return { customer: null };
    }

    return {
        customer: {
            id: data.user?.id,
            firstName: data.user?.user_metadata?.firstName,
            lastName: data.user?.user_metadata?.lastName,
            email: data.user?.email,
            acceptsMarketing: data.user?.user_metadata?.acceptsMarketing,
            phone: data.user?.phone
        }
    };
}

export async function revalidate(req: any): Promise<any> {
    return null;
}
