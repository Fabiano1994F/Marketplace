'use client'
import { useState, useEffect } from 'react';
import { useCart } from '../../contexts/CartContext'; 
import { ShoppingCart, Package, Menu, X, Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Importado para a busca funcional

export function Header() {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter(); // Inicializando o roteador
  
  const totalItems = cart?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  // Lógica de busca funcional
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redireciona para /products com o parâmetro de busca na URL
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false); // Fecha o menu se estiver no mobile
    }
  };

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Produtos', href: '/products' },
    { name: 'Categorias', href: '/categories' },
    { name: 'Sobre', href: '/about' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 gap-4">
          
          {/* Esquerda: Menu + Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button 
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={24} />
            </button>

            <Link href="/">
              <h1 className="text-xl font-bold text-blue-600 cursor-pointer hidden sm:block">
                Meu Marketplace
              </h1>
              <h1 className="text-xl font-bold text-blue-600 sm:hidden">MM</h1>
            </Link>
          </div>

          {/* --- BARRA DE PESQUISA CENTRALIZADA (Desktop) --- */}
          <form 
            onSubmit={handleSearch}
            className="flex-1 max-w-md relative group hidden md:block"
          >
            <input 
              type="text"
              placeholder="Buscar produtos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 border-none rounded-full py-2 pl-4 pr-10 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
              <Search size={18} />
            </button>
          </form>

          {/* Direita: Nav Desktop + Ícones */}
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
            <nav className="hidden xl:block mr-4">
              <ul className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link href="/orders" className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
              <Package size={22} />
            </Link>

            <Link href="/cart">
              <div className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingCart className="h-6 w-6 text-gray-700" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>
          </div>
        </div>

        {/* Busca Mobile (Aparece apenas abaixo de 768px) */}
        <div className="md:hidden px-4 pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text"
              placeholder="Buscar..."
              className="w-full bg-gray-100 border-none rounded-lg py-2 pl-4 pr-10 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={18} />
            </button>
          </form>
        </div>
      </header>

      {/* --- SIDEBAR MOBILE --- */}
      <div className={`fixed inset-0 z-[60] transition-all duration-300 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        />

        <aside className={`absolute left-0 top-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center justify-between mb-8 border-b pb-4">
              <span className="font-bold text-blue-600 text-lg">Navegação</span>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} className="text-gray-600" />
              </button>
            </div>
            
            <nav className="flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  style={{ transitionDelay: isMenuOpen ? `${(index + 1) * 100}ms` : '0ms' }}
                  className={`text-lg font-medium text-gray-700 hover:text-blue-600 transition-all duration-300 transform ${
                    isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Link extra no Mobile para Pedidos */}
            <div className="mt-auto pt-6 border-t">
              <Link 
                href="/orders" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 text-gray-600 font-bold hover:text-blue-600 transition-colors"
              >
                <Package size={20} />
                Meus Pedidos
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}