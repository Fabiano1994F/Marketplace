'use client'
import { Header } from '../../components/layout/Header';
import Link from 'next/link';
import { ChevronRight, LayoutGrid, Zap, ShoppingBag } from 'lucide-react';

const CATEGORIES_DATA = [
  {
    id: 'eletronicos',
    name: 'Eletrônicos',
    description: 'Gadgets, smartphones e o melhor da tecnologia.',
    count: '150+ Produtos',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=400&h=250&auto=format&fit=crop',
    color: 'bg-blue-600'
  },
  {
    id: 'roupas',
    name: 'Roupas',
    description: 'Moda masculina, feminina e coleções exclusivas.',
    count: '320+ Produtos',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400&h=250&auto=format&fit=crop',
    color: 'bg-purple-600'
  },
  {
    id: 'calcados',
    name: 'Calçados',
    description: 'Tênis esportivos, sapatos sociais e casuais.',
    count: '80+ Produtos',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&h=250&auto=format&fit=crop',
    color: 'bg-orange-600'
  },
  {
    id: 'esportes',
    name: 'Esportes',
    description: 'Equipamentos e vestuário para sua melhor performance.',
    count: '120+ Produtos',
    image: 'https://images.unsplash.com/photo-1461896704190-32137b238824?q=80&w=400&h=250&auto=format&fit=crop',
    color: 'bg-green-600'
  },
  {
    id: 'casa',
    name: 'Casa & Decoração',
    description: 'Tudo para deixar seu ambiente mais aconchegante.',
    count: '95+ Produtos',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=400&h=250&auto=format&fit=crop',
    color: 'bg-yellow-600'
  },
  {
    id: 'acessorios',
    name: 'Acessórios',
    description: 'Relógios, óculos e itens para completar seu estilo.',
    count: '210+ Produtos',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&h=250&auto=format&fit=crop',
    color: 'bg-pink-600'
  }
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest">
            <LayoutGrid size={16} />
            Nossos Departamentos
          </div>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter">
            O que você está <span className="text-blue-600">buscando?</span>
          </h1>
          <p className="text-gray-500 text-lg font-medium">
            Explore nossa curadoria de produtos dividida por categorias para facilitar sua escolha.
          </p>
        </div>

        {/* Grid de Categorias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES_DATA.map((category) => (
            <Link 
              key={category.id} 
              href={`/products?category=${category.id}`}
              className="group relative h-80 overflow-hidden rounded-[2.5rem] border border-gray-100 shadow-sm transition-all hover:shadow-2xl active:scale-[0.98]"
            >
              {/* Imagem de Fundo com Overlay */}
              <img 
                src={category.image} 
                alt={category.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Conteúdo do Card */}
              <div className="absolute bottom-0 left-0 p-8 w-full text-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${category.color}`}>
                    {category.count}
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight group-hover:text-blue-400 transition-colors">
                  {category.name}
                </h2>
                <p className="text-gray-300 text-sm line-clamp-2 pr-10 font-medium">
                  {category.description}
                </p>
                
                <div className="pt-4 flex items-center gap-2 font-bold text-sm text-white group-hover:translate-x-2 transition-transform">
                  Ver Coleção <ChevronRight size={18} className="text-blue-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Banner de Oferta Relâmpago (Opcional) */}
        <section className="mt-20 bg-gray-900 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4">
              <h3 className="text-3xl md:text-5xl font-black text-white">Não encontrou o que queria?</h3>
              <p className="text-gray-400 text-lg max-w-md">
                Nossa equipe de suporte está pronta para ajudar você a encontrar o produto perfeito.
              </p>
            </div>
            <button className="bg-white text-black px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-600 hover:text-white transition-all shadow-xl flex items-center gap-2">
               Falar com Especialista <Zap size={20} />
            </button>
          </div>
          {/* Decoração de fundo */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]" />
          <ShoppingBag size={150} className="absolute -bottom-10 -right-10 text-white/5 -rotate-12" />
        </section>
      </main>
    </div>
  );
}