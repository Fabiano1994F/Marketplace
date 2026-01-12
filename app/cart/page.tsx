'use client'
import { Header } from '../../components/layout/Header';
import { useCart } from '../../contexts/CartContext';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { cart, addToCart, decreaseQuantity, removeItemCompletely, cartTotal } = useCart();

  // Caso o carrinho esteja vazio
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white text-black">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <div className="flex flex-col items-center justify-center space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">Seu carrinho está vazio</h2>
            <p className="text-gray-500">Parece que você ainda não adicionou nenhum produto.</p>
            <Link 
              href="/" 
              className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all"
            >
              Voltar para a Loja
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Meu Carrinho</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LISTA DE PRODUTOS (Colunas da Esquerda) */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div 
                key={item.id} 
                className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-2xl border shadow-sm transition-hover hover:shadow-md"
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-24 h-24 object-cover rounded-xl" 
                />
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                  <p className="text-blue-600 font-bold">R$ {item.price.toFixed(2)}</p>
                </div>

                {/* CONTROLES DE QUANTIDADE */}
                <div className="flex items-center gap-4 bg-gray-100 rounded-lg px-3 py-2">
                  <button 
                    onClick={() => decreaseQuantity(item.id)}
                    className="p-1 hover:text-blue-600 transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="font-bold min-w-[20px] text-center">{item.quantity}</span>
                  <button 
                    onClick={() => addToCart(item)}
                    className="p-1 hover:text-blue-600 transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                {/* REMOVER TOTALMENTE */}
                <button 
                  onClick={() => removeItemCompletely(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Remover item"
                >
                  <Trash2 size={22} />
                </button>
              </div>
            ))}
          </div>

          {/* RESUMO DO PEDIDO (Coluna da Direita) */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm h-fit sticky top-24">
            <h2 className="text-xl font-bold mb-6 border-b pb-4">Resumo do Pedido</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>R$ {cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Entrega</span>
                <span className="text-green-600 font-medium">Grátis</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4 border-t">
                <span>Total</span>
                <span className="text-blue-600 font-mono">R$ {cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* BOTÃO QUE LEVA AO CHECKOUT */}
            <Link href="/checkout">
              <button className="group w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
                Ir para o Pagamento
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            <Link href="/">
              <button className="w-full mt-4 text-gray-500 font-medium hover:text-gray-800 transition-colors">
                Continuar Comprando
              </button>
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}