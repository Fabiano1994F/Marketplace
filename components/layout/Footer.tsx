'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, ShoppingBag } from 'lucide-react';

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Coluna 1: Branding */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 text-white group">
              <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <ShoppingBag size={24} className="fill-white" />
              </div>
              <span className="text-xl font-black tracking-tighter">Meu Marketplace</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Sua curadoria premium de produtos globais. Estilo, tecnologia e conforto em um só lugar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-all"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-all"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Coluna 2: Navegação */}
          <div>
            <h4 className="text-white font-bold mb-6">Navegação</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-blue-400">Início</Link></li>
              <li><Link href="/products" className="hover:text-blue-400">Produtos</Link></li>
              <li><Link href="/categories" className="hover:text-blue-400">Categorias</Link></li>
              <li><Link href="/about" className="hover:text-blue-400">Sobre</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Suporte */}
          <div>
            <h4 className="text-white font-bold mb-6">Suporte</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-blue-400">Minha Conta</Link></li>
              <li><Link href="#" className="hover:text-blue-400">Rastrear Pedido</Link></li>
              <li><Link href="#" className="hover:text-blue-400">Devoluções</Link></li>
            </ul>
          </div>

          {/* Coluna 4: Contato */}
          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-600" />
                <span>São Paulo, SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-600" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-600" />
                <span>contato@loja.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Rodapé Inferior */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {year || '2026'} Meu Marketplace. Todos os direitos reservados.</p>
          <div className="flex gap-4 grayscale opacity-50">
            <span className="bg-white px-2 py-0.5 rounded text-black font-bold">VISA</span>
            <span className="bg-white px-2 py-0.5 rounded text-black font-bold">MASTER</span>
            <span className="bg-white px-2 py-0.5 rounded text-black font-bold">PIX</span>
          </div>
        </div>
      </div>
    </footer>
  )};

export default Footer;