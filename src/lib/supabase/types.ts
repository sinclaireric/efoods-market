export type PaymentType = 'advance' | 'on_delivery';
export type DealStatus = 'open' | 'closed' | 'cancelled' | 'completed';
export type UserRole = 'customer' | 'admin' | 'delivery' | 'cashier';
export type OrderStatus = 'pending' | 'confirmed' | 'paid' | 'ready' | 'delivered' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface Profile {
    id: string;
    email: string;
    full_name?: string;
    phone?: string;
    role: UserRole;
    address?: string;
    city?: string;
    avatar_url?: string;
    created_at: string;
    updated_at: string;
}

export interface DealCategory {
    id: string;
    name: string;
    slug: string;
    image_url?: string;
    created_at: string;
    updated_at: string;
}

export interface DealProduct {
    id: string;
    category_id: string;
    name: string;
    description?: string;
    image_url?: string;
    unit?: string;
    created_at: string;
    updated_at: string;
    // Relations
    category?: DealCategory;
}

export interface DeliveryOption {
    id: string;
    deal_id: string;
    delivery_date: string;
    delivery_location?: string;
    available_slots?: number;
    created_at: string;
}

export interface Deal {
    id: string;
    product_id: string;
    title: string;
    description?: string;
    normal_price: number;
    discounted_price: number;
    min_subscribers: number;
    max_subscribers?: number;
    current_subscribers: number;
    start_date: string;
    end_date: string;
    // delivery_date removed in favor of delivery_options relation
    available_quantity?: number;
    unit: string;
    payment_type: PaymentType;
    status: DealStatus;
    is_featured: boolean;
    created_at: string;
    updated_at: string;
    // Relations
    product?: DealProduct;
    delivery_options?: DeliveryOption[];
}

export interface Order {
    id: string;
    deal_id: string;
    user_id: string;
    delivery_option_id?: string;
    quantity: number;
    total_amount: number;
    status: OrderStatus;
    payment_status: PaymentStatus;
    delivery_address?: string;
    delivery_notes?: string;
    confirmed_at?: string;
    paid_at?: string;
    delivered_at?: string;
    cancelled_at?: string;
    created_at: string;
    updated_at: string;
    // Relations
    deal?: Deal;
    user?: Profile;
    delivery_option?: DeliveryOption;
}
