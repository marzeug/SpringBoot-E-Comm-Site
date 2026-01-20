import { ShoppingCart, Home, Star, UtensilsCrossed } from 'lucide-react';
import logo from '../assets/img/logo.png';
import BananImg from '../assets/img/products/bananan.jpg';
import OrangeImg from '../assets/img/products/orange.jpg';
import AppleImg from '../assets/img/products/apple.jpg';
import FraiseImg from '../assets/img/products/fraise.jpg';
import PoireImg from '../assets/img/products/poire.jpg';
import KiwiImg from '../assets/img/products/kiwi.png';

import { useCart } from '../context/CartContext';

const PRODUCTS = [
    {
        id: 1,
        name: "Bananane",
        description: "Bananane sucrée traditionnelle marocaine, parfaite pour une collation rapide.",
        price: 1.50,
        image: BananImg,
        rating: 4.2
    },
    {
        id: 2,
        name: "Orange",
        description: "Orange juteuse et rafraîchissante, riche en vitamine C.",
        price: 1.30,
        image: OrangeImg,
        rating: 4.8
    },
    {
        id: 3,
        name: "Apple",
        description: "Apple croquante et sucrée, idéale pour une alimentation saine.",
        price: 1.45,
        image: AppleImg,
        rating: 5.0
    },
    {
        id: 4,
        name: "Poire",
        description: "Poire juteuse et douce, parfaite pour une pause gourmande.",
        price: 1.60,
        image: PoireImg, // Remplace par une image de poire si tu en as une
        rating: 4.7
    },
    {
        id: 5,
        name: "Fraise",
        description: "Fraise fraîche et sucrée, idéale pour les desserts ou à grignoter.",
        price: 2.10,
        image: FraiseImg, // Remplace par une image de fraise si tu en as une
        rating: 4.9
    },
    {
        id: 6,
        name: "Kiwi",
        description: "Kiwi acidulé et riche en vitamine C, pour faire le plein d'énergie.",
        price: 1.80,
        image: KiwiImg, // Remplace par une image de kiwi si tu en as une
        rating: 4.6
    }

];

export function StoreContent() {
    const { addToCart, toggleCart, totalItems } = useCart();

    return ( 
    <div className="min-h-screen bg-[#f5f6fa] text-[#222] font-sans selection:bg-green-200/40">
            {/* Navbar Premium */}
            <nav className="border-b border-gray-200 bg-white/90 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center items-center h-20 relative">
                        <div className="flex flex-col items-center gap-2">
                            <img
                                src={logo}
                                alt="GI20 Logo"
                                className="w-14 h-14 object-contain rounded-full border border-gray-200 shadow"
                            />
                            <span className="text-xl font-bold tracking-tight text-[#222] antialiased">GI20 Shop</span>
                        </div>
                        {/* Cart button moved to right */}
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-8">
                            <button
                                onClick={toggleCart}
                                className="relative p-3 text-gray-600 hover:text-white transition-all hover:bg-green-700 rounded-full group bg-green-500"
                            >
                                <ShoppingCart size={22} />
                                {totalItems > 0 && (
                                    <span className="absolute top-1 right-1 bg-green-600 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center text-white ring-2 ring-stone-950 group-hover:scale-110 transition-transform animate-in zoom-in">
                                         {totalItems}
                                    </span>
                                )}
                            
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section Aesthetic */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">


                {/* Grid de Productos Rediseñado */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="group relative bg-stone-900 border border-white/5 rounded-[2rem] p-4 hover:border-green-500/30 transition-all duration-500 hover:-translate-y-2">
                            {/* Imagen del Producto */}
                            <div className="aspect-[4/3] rounded-[1.5rem] mb-6 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />

                                
                            </div>

                            {/* Contenido de la Tarjeta */}
                            <div className="px-2 pb-2">
                                <h3 className="text-2xl font-bold mb-2 text-stone-100 group-hover:text-green-400 transition-colors">{product.name}</h3>
                                <p className="text-stone-500 text-sm mb-6 leading-relaxed line-clamp-2">
                                    {product.description}
                                </p>

                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-stone-500 font-medium uppercase tracking-wider">Prix</span>
                                        <span className="text-2xl font-bold text-white">{product.price.toFixed(2)}€</span>
                                    </div>
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="bg-white text-stone-950 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-green-500 hover:text-white transition-all duration-300 shadow-xl shadow-black/20 flex items-center gap-2 group/btn active:scale-95"
                                    >
                                        Ajouter
                                        <ShoppingCart size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
