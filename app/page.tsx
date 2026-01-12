'use client'
import { Header } from '../components/layout/Header';
import Link from 'next/link';
import { ChevronRight, Star, ShoppingBag, Zap } from 'lucide-react';
import { ALL_PRODUCTS } from './lib/data';

const PRODUCTS = ALL_PRODUCTS.slice(0, 6);


const CATEGORIES = [
  { name: 'Eletrônicos', icon: '📱' },
  { name: 'Roupas', icon: '👕' },
  { name: 'Esportes', icon: '⚽' },
  { name: 'Casa', icon: '🏠' },
  { name: 'Acessórios', icon: '⌚' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      
      <main className="container mx-auto px-4 pb-20">
        
        {/* --- SECTION 1: HERO BANNER --- */}
        <section className="relative mt-6 overflow-hidden rounded-[2rem] bg-blue-600 min-h-[450px] flex items-center">
          {/* Background Decorativo */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 px-8 md:px-16 py-12 max-w-2xl">
            <span className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest text-blue-100 uppercase bg-blue-500 rounded-full">
              Nova Coleção 2026
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
              Estilo e Conforto para o seu <span className="text-yellow-400">Dia a Dia.</span>
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-md">
              Aproveite descontos exclusivos de até 40% em toda a linha esportiva apenas esta semana.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-lg active:scale-95 flex items-center gap-2">
                Comprar Agora <ChevronRight size={20} />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
                Saber Mais
              </button>
            </div>
          </div>
          
          {/* Elemento Visual à Direita */}
          <div className="hidden lg:flex absolute right-20 items-center justify-center">
            <div className="w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" />
            <ShoppingBag size={200} className="absolute text-white/20 rotate-12" />
          </div>
        </section>

        {/* --- SECTION 2: CATEGORIAS --- */}
        <section className="py-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-gray-800 tracking-tight">Explorar Categorias</h3>
            <button className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              Ver todas <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="flex flex-col items-center gap-3 min-w-[120px] group cursor-pointer">
                <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-3xl group-hover:bg-blue-600 group-hover:text-white group-hover:-translate-y-2 transition-all duration-300 shadow-sm border border-gray-100">
                  {cat.icon}
                </div>
                <span className="font-bold text-sm text-gray-600 group-hover:text-blue-600">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* --- SECTION 3: PRODUTOS EM DESTAQUE --- */}
        <section>
          <div className="flex items-center gap-2 mb-8">
            <Zap className="text-yellow-500 fill-yellow-500" size={24} />
            <h3 className="text-2xl font-black text-gray-800 tracking-tight">Ofertas em Destaque</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group relative bg-white rounded-[2rem] border border-gray-100 p-4 transition-all hover:shadow-2xl hover:border-transparent">
                <Link href={`/product/${product.id}`} className="block">
                  {/* Container Imagem */}
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50 mb-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                      <Star size={12} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-bold">4.8</span>
                    </div>
                  </div>

                  {/* Detalhes */}
                  <div className="space-y-1 px-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{product.category}</span>
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                    <div className="flex items-center justify-between pt-2">
                      <p className="text-2xl font-black text-gray-900">R$ {product.price.toFixed(2)}</p>
                      <button className="bg-gray-900 text-white p-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg active:scale-90">
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}