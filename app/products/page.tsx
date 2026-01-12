'use client'
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ALL_PRODUCTS } from '../lib/data'; // Importando do seu novo banco de dados
import { Header } from '../../components/layout/Header';
import { useCart } from '../../contexts/CartContext';
import { ShoppingCart, Star } from 'lucide-react';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  
  // 1. Captura o termo de busca da URL (ex: ?search=tenis)
  const searchQuery = searchParams.get('search') || '';

  // 2. Lógica de Filtro Inteligente
  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((product) => {
      const searchTerm = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
      );
    });
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        {/* Cabeçalho da Listagem */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              {searchQuery ? 'Resultados da Busca' : 'Todos os Produtos'}
            </h1>
            {searchQuery && (
              <p className="text-gray-500 mt-1">
                Mostrando resultados para: <span className="font-bold text-blue-600">"{searchQuery}"</span>
              </p>
            )}
          </div>
          <div className="text-sm font-medium text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            {filteredProducts.length} produtos encontrados
          </div>
        </div>

        {/* Grid de Produtos */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col">
                {/* Imagem */}
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-6 flex-grow">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-black text-gray-900">
                      R$ {product.price.toFixed(2)}
                    </span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-gray-900 text-white p-4 rounded-2xl hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-gray-200"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Estado Vazio */
          <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-200">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Nenhum produto encontrado</h3>
            <p className="text-gray-500 mt-2">Tente buscar por termos diferentes ou navegue pelas categorias.</p>
          </div>
        )}
      </main>
    </div>
  );
}