import React from "react";
import { MessageCircle, ExternalLink, Diamond, ShoppingBag } from "lucide-react";

const whatsappNumber = "918999454654";

const products = [
  {
    name: "Long Mangalsutra",
    category: "Necklace",
    link: "https://meesho.com/siyaa-fashion-long-mangalsutra/p/evqc4b",
    image: "https://images.meesho.com/images/products/899823323/3zees_512.avif?width=512"
  },
  {
    name: "Kashmiri Bangles",
    category: "Bangles",
    link: "https://meesho.com/siyaa-fashion-kashmiri-bangles/p/eujg6v",
    image: "https://images.meesho.com/images/products/897822391/6ra9q_512.avif?width=512"
  },
  {
    name: "Copper Bangles Set 1",
    category: "Bangles",
    link: "https://meesho.com/siyaa-fashion-copper-bangles-set/p/eue166",
    image: "https://images.meesho.com/images/products/897569646/nzqrq_512.avif?width=512"
  },
  {
    name: "Copper Bangles Set 2",
    category: "Bangles",
    link: "https://meesho.com/siyaa-fashion-copper-bangles-set/p/eu5dic",
    image: "https://images.meesho.com/images/products/897165732/vaacv_512.avif?width=512"
  },
  {
    name: "Copper Bangles Set 3",
    category: "Bangles",
    link: "https://meesho.com/copper-bangles-set/p/ert8y9",
    image: "https://images.meesho.com/images/products/893240721/l0qtm_512.avif?width=512"
  },
  {
    name: "Temple Mangalsutra 1",
    category: "Necklace",
    link: "https://meesho.com/temple-long-mangalsutra/p/erojyj",
    image: "https://images.meesho.com/images/products/893021707/wppfu_512.avif?width=512"
  },
  {
    name: "Temple Mangalsutra 2",
    category: "Necklace",
    link: "https://meesho.com/temple-long-mangalsutra/p/eom3n9",
    image: "https://images.meesho.com/images/products/887868405/axzga_512.avif?width=512"
  }
];

export default function App() {
  return (
    <div className="bg-[#faf9f6] min-h-screen font-serif text-[#2c2c2c]">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Diamond className="text-amber-600" size={24} />
          <h1 className="text-2xl tracking-widest uppercase font-light">Siyaa <span className="font-bold">Fashion</span></h1>
        </div>
        {/* <div className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
          <a href="#" className="hover:text-amber-700 transition">Collections</a>
          <a href="#" className="hover:text-amber-700 transition">New Arrivals</a>
          <a href="#" className="hover:text-amber-700 transition">About</a>
        </div>
        */}
      </nav>

      {/* Hero Section */}
      <section className="relative h-[40vh] flex flex-col items-center justify-center text-center bg-[#1a1a1a] text-white px-4">
        <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <h2 className="relative text-4xl md:text-6xl font-light tracking-tighter mb-4">
          The <span className="italic">Heritage</span> Collection
        </h2>
        <div className="relative w-24 h-px bg-amber-500 mb-4"></div>
        <p className="relative text-stone-400 max-w-lg mx-auto font-sans tracking-wide uppercase text-xs">
          Exquisite Craftsmanship • Timeless Elegance • Global Shipping
        </p>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {products.map((product, index) => {
            const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`I'm interested in ${product.name}.`)}`;

            return (
              <div
                key={index}
                className="group relative flex flex-col bg-white border border-stone-100 overflow-hidden transition-all duration-500 hover:shadow-2xl"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                  
                  {/* Floating Action for Meesho */}
                  <a
                    href={product.link}
                    target="_blank"
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-white text-black px-6 py-2 text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-black hover:text-white"
                  >
                    <ShoppingBag size={14} /> Quick View
                  </a>
                </div>

                {/* Content */}
                <div className="p-6 text-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-amber-700 mb-1 block">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-medium text-stone-800 mb-4 truncate">
                    {product.name}
                  </h3>
                  
                  <div className="h-px bg-stone-100 w-full mb-4"></div>

                  {/* WhatsApp Primary Action */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3 font-sans text-sm tracking-wide hover:bg-[#1DA851] transition-colors"
                  >
                    <MessageCircle size={18} />
                    Inquire on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-12 text-center bg-white">
        <p className="text-stone-400 text-xs tracking-[0.3em] uppercase">
          © 2026 Siyaa Fashion Luxury Retail
        </p>
      </footer>
    </div>
  );
}