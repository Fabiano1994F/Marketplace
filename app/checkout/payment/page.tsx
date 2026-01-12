'use client'
import { useState, useEffect } from 'react';
import { useCart } from '../../../contexts/CartContext';
import { Header } from '../../../components/layout/Header';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { QrCode, Timer, CheckCircle, CreditCard } from 'lucide-react';

export default function PaymentPage() {
  const { cartTotal, saveOrder, clearCart } = useCart();
  const router = useRouter();
  
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || paymentMethod !== 'pix' || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, paymentMethod, mounted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFinalize = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      saveOrder(); 
      clearCart(); 
      toast.success('Pagamento processado!');
      router.push('/checkout/success'); 
    } catch (error) {
      toast.error('Erro ao processar.');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Header />
      <main className="container mx-auto px-4 py-10 max-w-xl">
        <div className="bg-white p-8 rounded-3xl shadow-lg border space-y-6">
          <h1 className="text-2xl font-bold text-center">Pagamento</h1>
          
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => setPaymentMethod('pix')} className={`p-4 rounded-2xl border-2 flex flex-col items-center ${paymentMethod === 'pix' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 text-gray-400'}`}>
              <QrCode size={24} /> <span className="font-bold">Pix</span>
            </button>
            <button onClick={() => setPaymentMethod('card')} className={`p-4 rounded-2xl border-2 flex flex-col items-center ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 text-gray-400'}`}>
              <CreditCard size={24} /> <span className="font-bold">Cartão de Crédito/Débito</span>
            </button>
          </div>

          <div className="py-4 bg-gray-50 rounded-2xl text-center">
            <p className="text-3xl font-black text-gray-800">R$ {cartTotal.toFixed(2)}</p>
          </div>

          {paymentMethod === 'pix' ? (
            <div className="space-y-4 text-center">
               <div className="flex justify-center text-blue-600 font-mono font-bold"><Timer size={20} className="mr-2"/> {formatTime(timeLeft)}</div>
               <div className="bg-white border-2 border-dashed p-4 w-44 h-44 mx-auto rounded-xl flex items-center justify-center">
                 <QrCode size={150} />
               </div>
            </div>
          ) : (
            <div className="space-y-3">
              <input type="text" placeholder="Número do Cartão" className="w-full p-3 border rounded-xl outline-none" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="MM/AA" className="p-3 border rounded-xl outline-none" />
                <input type="text" placeholder="CVV" className="p-3 border rounded-xl outline-none" />
              </div>
            </div>
          )}

          <button onClick={handleFinalize} disabled={loading} className="w-full py-4 rounded-2xl font-bold text-white bg-green-600 hover:bg-green-700 transition-all">
            {loading ? 'Processando...' : 'Confirmar Pagamento'}
          </button>
        </div>
      </main>
    </div>
  );
}