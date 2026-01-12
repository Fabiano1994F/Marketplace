// components/products/ProductCard.tsx
import Link from 'next/link';
import { useCart } from '../../contexts/CartContext';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    store: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    
    toast.success(`${product.name} adicionado ao carrinho!`, {
      style: {
        border: '1px solid #10B981',
        padding: '16px',
        color: '#065F46',
        fontWeight: 'bold',
      },
      iconTheme: {
        primary: '#10B981',
        secondary: '#FFFAEE',
      },
    });
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
      
      {/* Imagem como Link para Detalhes */}
      <Link href={`/product/${product.id}`}>
        <a className="cursor-pointer block relative h-48 w-full overflow-hidden bg-gray-200">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </a>
      </Link>

      <div className="p-4">
        <p className="text-xs text-blue-500 font-medium uppercase tracking-wider">{product.store}</p>
        
        {/* Título como Link para Detalhes */}
        <Link href={`/product/${product.id}`}>
          <a>
            <h3 className="text-gray-800 font-semibold mt-1 truncate hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </a>
        </Link>
        
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
          
          {/* Botão de Adicionar */}
          <button 
            onClick={handleAddToCart}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors flex items-center justify-center shadow-md active:scale-95"
            title="Adicionar ao carrinho"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}