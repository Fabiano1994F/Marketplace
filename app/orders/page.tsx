'use client'
import { Header } from '../../components/layout/Header';
import { useCart } from '../../contexts/CartContext';
import Link from 'next/link';

export default function OrdersPage() {
  const { orders } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Header />
      <main className="container mx-auto px-4 py-10 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Meus Pedidos</h1>

        {orders.length === 0 ? (
          <div className="text-center bg-white p-10 rounded-2xl border">
            <p className="text-gray-500 mb-4">Você ainda não realizou nenhum pedido.</p>
            <Link href="/" className="text-blue-600 font-bold hover:underline">Ir para a loja</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-6 rounded-2xl border shadow-sm">
                <div className="flex justify-between border-b pb-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Pedido #{order.id}</p>
                    <p className="font-semibold">{order.date}</p>
                  </div>
                  <p className="text-lg font-bold text-blue-600">R$ {order.total.toFixed(2)}</p>
                </div>
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.quantity}x {item.name}</span>
                      <span className="text-gray-600 text-xs">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}