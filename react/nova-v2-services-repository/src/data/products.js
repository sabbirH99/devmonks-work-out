import headphones from '../assets/images/products/headphones.jpg'
import smartwatch from '../assets/images/products/smartwatch.jpg'
import sneakers from '../assets/images/products/sneakers.jpg'
import jacket from '../assets/images/products/jacket.jpg'
import speaker from '../assets/images/products/speaker.jpg'
import wallet from '../assets/images/products/wallet.jpg'
import lamp from '../assets/images/products/lamp.jpg'
import backpack from '../assets/images/products/backpack.jpg'

export const products = [
    {
        id: 1,
        name: 'Aero Wireless Headphones',
        slug: 'aero-wireless-headphones',
        category: 'Electronics',
        price: 129,
        originalPrice: 179,
        rating: 4.8,
        reviews: 214,
        inStock: false,
        image: headphones,
        description: 'Experience immersive sound with premium wireless headphones, comfortable ear cushions, and long-lasting battery life.',
        about: 'The Aero Wireless Headphones are designed for everyday listening. Enjoy rich, balanced audio whether you are working, travelling, or relaxing. Their soft over-ear cushions provide lasting comfort, while wireless connectivity keeps your setup clean and convenient.',
        specifications: {
            material: 'Premium ABS plastic and protein leather',
            dimensions: '19 × 17 × 8 cm',
            weight: '250g',
            warranty: '1 year'
        }
    },
    {
        id: 2,
        name: 'Pulse Smartwatch S5',
        slug: 'pulse-smartwatch-s5',
        category: 'Electronics',
        price: 249,
        originalPrice: null,
        rating: 4.6,
        reviews: 158,
        inStock: false,
        image: smartwatch,
        description: 'Stay connected and keep track of your daily activity with a sleek smartwatch built for modern life.',
        about: 'The Pulse Smartwatch S5 combines everyday convenience with a clean, modern design. Monitor your activity, receive notifications, and access useful features directly from your wrist. Its lightweight build makes it comfortable enough for all-day wear.',
        specifications: {
            material: 'Aluminium alloy and silicone',
            dimensions: '45 × 38 × 11 mm',
            weight: '42g',
            warranty: '1 year'
        }
    },
    {
        id: 3,
        name: 'Stride Runner Sneakers',
        slug: 'stride-runner-sneakers',
        category: 'Fashion',
        price: 89,
        originalPrice: 120,
        rating: 4.9,
        reviews: 342,
        inStock: true,
        image: sneakers,
        description: 'Move comfortably throughout the day with lightweight sneakers designed for everyday versatility.',
        about: 'Stride Runner Sneakers offer a balance of comfort, support, and contemporary style. Their breathable upper helps keep your feet comfortable, while the cushioned sole provides support for daily walks and casual activities.',
        specifications: {
            material: 'Breathable mesh and rubber',
            dimensions: 'Available in multiple sizes',
            weight: '620g per pair',
            warranty: '6 months'
        }
    },
    {
        id: 4,
        name: 'Arc Leather Jacket',
        slug: 'arc-leather-jacket',
        category: 'Fashion',
        price: 219,
        originalPrice: null,
        rating: 4.5,
        reviews: 87,
        inStock: true,
        image: jacket,
        description: 'A timeless leather jacket with a refined silhouette and versatile styling for everyday wear.',
        about: 'The Arc Leather Jacket brings classic design into a modern wardrobe. Its structured silhouette and carefully finished details create a versatile outer layer that works across casual and smart-casual outfits.',
        specifications: {
            material: 'Premium faux leather and polyester lining',
            dimensions: 'Available in multiple sizes',
            weight: '850g',
            warranty: '6 months'
        }
    },
    {
        id: 5,
        name: 'Orbit Bluetooth Speaker',
        slug: 'orbit-bluetooth-speaker',
        category: 'Electronics',
        price: 79,
        originalPrice: 99,
        rating: 4.7,
        reviews: 203,
        inStock: false,
        image: speaker,
        description: 'Enjoy clear, room-filling audio with a compact Bluetooth speaker made for music on the go.',
        about: 'The Orbit Bluetooth Speaker delivers convenient wireless listening in a compact design. Connect your devices with Bluetooth and enjoy your favourite music at home, outdoors, or wherever the day takes you.',
        specifications: {
            material: 'ABS plastic and fabric mesh',
            dimensions: '18 × 8 × 8 cm',
            weight: '480g',
            warranty: '1 year'
        }
    },
    {
        id: 6,
        name: 'Heritage Leather Wallet',
        slug: 'heritage-leather-wallet',
        category: 'Accessories',
        price: 45,
        originalPrice: null,
        rating: 4.8,
        reviews: 129,
        inStock: true,
        image: wallet,
        description: 'Keep your everyday essentials organized with a compact wallet featuring a timeless design.',
        about: 'The Heritage Leather Wallet combines practical storage with understated style. Its compact design offers dedicated space for cards and cash without adding unnecessary bulk to your everyday carry.',
        specifications: {
            material: 'Genuine leather',
            dimensions: '11 × 9 × 2 cm',
            weight: '90g',
            warranty: '6 months'
        }
    },
    {
        id: 7,
        name: 'Lumen Desk Lamp',
        slug: 'lumen-desk-lamp',
        category: 'Home & Living',
        price: 59,
        originalPrice: 75,
        rating: 4.4,
        reviews: 64,
        inStock: true,
        image: lamp,
        description: 'Bring focused lighting to your workspace with a minimal desk lamp designed for everyday use.',
        about: 'The Lumen Desk Lamp adds practical lighting to your desk or bedside table. Its clean silhouette fits naturally into modern interiors, while its adjustable design helps direct light where you need it most.',
        specifications: {
            material: 'Aluminium alloy and ABS plastic',
            dimensions: '35 × 15 × 15 cm',
            weight: '700g',
            warranty: '1 year'
        }
    },
    {
        id: 8,
        name: 'Voyager Daypack',
        slug: 'voyager-daypack',
        category: 'Accessories',
        price: 99,
        originalPrice: null,
        rating: 4.7,
        reviews: 176,
        inStock: true,
        image: backpack,
        description: 'Carry your daily essentials with a versatile backpack designed for comfort and organization.',
        about: 'The Voyager Daypack is built for daily commutes, short trips, and everyday adventures. Its spacious main compartment and practical storage options help keep your belongings organized, while adjustable shoulder straps provide a comfortable fit.',
        specifications: {
            material: 'Water-resistant polyester',
            dimensions: '45 × 30 × 15 cm',
            weight: '650g',
            warranty: '1 year'
        }
    },
]