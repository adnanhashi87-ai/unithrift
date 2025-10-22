export interface Product {
    id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    imageUrl: string;
    pickupLocation: string;
    deliveryOptions: boolean;
}

export interface User {
    id: string;
    username: string;
    email: string;
    password: string;
    profilePicture?: string;
}

export interface Order {
    id: string;
    userId: string;
    productId: string;
    quantity: number;
    totalPrice: number;
    deliveryAddress: string;
    orderDate: Date;
}

export interface Donation {
    id: string;
    userId: string;
    itemDetails: string;
    charityId: string;
    pickupDate: Date;
}