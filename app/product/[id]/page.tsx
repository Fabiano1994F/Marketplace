'use client'
import { Header } from '../../../components/layout/Header';
import { useParams } from 'next/navigation';
import { useCart } from '../../../contexts/CartContext';
import { toast } from 'react-hot-toast';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { ALL_PRODUCTS } from '../../lib/data';

const PRODUCTS = ALL_PRODUCTS;


export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  
  const product = PRODUCTS.find(p => p.id === Number(params.id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <p className="text-xl font-bold">Produto não encontrado!</p>
        <Link href="/" className="text-blue-600 underline">Voltar para a Home</Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.name} adicionado!`);
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-16">
        {/* Botão Voltar */}
        <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors">
          <ArrowLeft size={20} /> Voltar para a loja
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Imagem com fundo trabalhado */}
          <div className="bg-gray-50 rounded-[2.5rem] p-8 flex items-center justify-center border border-gray-100 shadow-inner">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-auto rounded-3xl mix-blend-multiply transition-transform hover:scale-105 duration-500" 
            />
          </div>

          {/* Informações do Produto */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">{product.category}</span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 py-2">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                </div>
                <span className="text-sm text-gray-400 font-medium">(48 avaliações)</span>
              </div>
            </div>

            <div className="border-y border-gray-100 py-6">
              <p className="text-4xl font-black text-gray-900">R$ {product.price.toFixed(2)}</p>
              <p className="text-green-600 text-sm font-bold mt-1 italic">Disponível em estoque</p>
            </div>

            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={handleAdd}
                className="flex-1 bg-blue-600 text-white py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95 flex items-center justify-center gap-3 text-lg"
              >
                <ShoppingCart size={24} />
                Adicionar ao Carrinho
              </button>
            </div>

            {/* Selos de Confiança */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <ShieldCheck className="text-blue-600" size={24} />
                <span className="text-xs font-bold text-gray-600 leading-tight">Garantia de 1 ano de fábrica</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-blue-600 text-xl">🚚</div>
                <span className="text-xs font-bold text-gray-600 leading-tight">Frete grátis em compras acima de R$200</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}