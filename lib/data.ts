export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: "smoothies" | "milkshakes" | "juices" | "omelettes" | "sandwiches" | "bowls";
    image: string;
    tags: string[];
    calories: number;
    prepTime: number;
}

export interface CartItem extends MenuItem {
    quantity: number;
}

export interface Order {
    id: string;
    customerName: string;
    email: string;
    phone: string;
    address: string;
    items: CartItem[];
    total: number;
    status: "pending" | "preparing" | "ready" | "delivered";
    createdAt: string;
    paymentMethod: string;
}

export const menuItems: MenuItem[] = [
    {
        id: "1",
        name: "Nebula Berry Blast",
        description: "Antioxidant-rich mixed berries with almond milk, chia seeds, and cosmic honey drizzle",
        price: 280,
        category: "smoothies",
        image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=800&auto=format&fit=crop",
        tags: ["Popular", "Vegan"],
        calories: 240,
        prepTime: 5,
    },
    {
        id: "2",
        name: "Galactic Green Goddess",
        description: "Spinach, kale, green apple, ginger, and spirulina with a moon dust topping",
        price: 320,
        category: "smoothies",
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&auto=format&fit=crop",
        tags: ["Healthy", "Detox"],
        calories: 180,
        prepTime: 6,
    },
    {
        id: "3",
        name: "Stardust Vanilla Shake",
        description: "Premium vanilla bean ice cream with edible gold flakes and caramel constellation drizzle",
        price: 350,
        category: "milkshakes",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop",
        tags: ["Signature", "Sweet"],
        calories: 450,
        prepTime: 7,
    },
    {
        id: "4",
        name: "Black Hole Chocolate",
        description: "Dark chocolate, Oreo crumble, black sesame, and whipped cream singularity",
        price: 380,
        category: "milkshakes",
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800&auto=format&fit=crop",
        tags: ["Rich", "Indulgent"],
        calories: 520,
        prepTime: 8,
    },
    {
        id: "5",
        name: "Solar Flare Citrus",
        description: "Fresh orange, grapefruit, turmeric, and cayenne pepper for a spicy kick",
        price: 220,
        category: "juices",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800&auto=format&fit=crop",
        tags: ["Fresh", "Spicy"],
        calories: 160,
        prepTime: 4,
    },
    {
        id: "6",
        name: "Midnight Eclipse Omelette",
        description: "Three-egg omelette with squid ink, truffle cheese, and caviar pearls",
        price: 420,
        category: "omelettes",
        image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&auto=format&fit=crop",
        tags: ["Premium", "Savory"],
        calories: 380,
        prepTime: 12,
    },
    {
        id: "7",
        name: "Asteroid Belt Sandwich",
        description: "Grilled sourdough with meteorite-spiced chicken, avocado, and cosmic sauce",
        price: 340,
        category: "sandwiches",
        image: "https://images.unsplash.com/photo-1553909489-cd47e3b4430f?w=800&auto=format&fit=crop",
        tags: ["Spicy", "Filling"],
        calories: 520,
        prepTime: 10,
    },
    {
        id: "8",
        name: "Lunar Grain Bowl",
        description: "Quinoa, purple cabbage, edamame, moon mushrooms, and tahini stardust dressing",
        price: 360,
        category: "bowls",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop",
        tags: ["Vegan", "Healthy"],
        calories: 410,
        prepTime: 8,
    },
];

export const testimonials = [
    {
        id: "1",
        name: "Arjun Mehta",
        role: "Food Critic",
        content: "Moon Bar redefines the food truck experience. The Nebula Berry Blast is otherworldly.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
    },
    {
        id: "2",
        name: "Priya Sharma",
        role: "Instagram Influencer",
        content: "Finally, a food truck that understands aesthetics AND taste. The neon vibes are unreal.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
    },
    {
        id: "3",
        name: "Rahul Verma",
        role: "Regular Customer",
        content: "The Black Hole Chocolate shake is my midnight craving fix. Consistently excellent.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop",
    },
];