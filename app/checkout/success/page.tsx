'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle, Package, ArrowRight, ShoppingBag } from 'lucide-react'
import { Header } from '../../../components/layout/Header'

export default function SuccessPage() {
  const [address, setAddress] = useState<any>(null)
  const [orderNumber, setOrderNumber] = useState('')

  useEffect(() => {
    // Recupera o endereço que salvamos no passo anterior
    const savedAddress = localStorage.getItem('@MeuMarketplace:address')
    if (savedAddress) {
      setAddress(JSON.parse(savedAddress))
    }

    // Gera um número de pedido aleatório para simulação
    setOrderNumber(Math.floor(Math.random() * 90000 + 10000).toString())

    // Opcional: Limpar o carrinho e o endereço do localStorage aqui
    // localStorage.removeItem('@MeuMarketplace:cart')
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Header />
      
      <main className="container mx-auto px-4 py-16 max-w-2xl text-center">
        {/* Ícone de Sucesso Animado */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full animate-bounce">
            <CheckCircle size={64} className="text-green-600" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-2">Pedido Realizado com Sucesso!</h1>
        <p className="text-gray-600 mb-8 text-lg">
          Obrigado pela sua compra. Seu pedido <span className="font-bold text-blue-600">#{orderNumber}</span> foi confirmado e está sendo processado.
        </p>

        {/* Resumo da Entrega */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border text-left mb-8">
          <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-4 border-b pb-2">
            <Package size={20} />
            Dados de Entrega
          </h2>
          {address ? (
            <div className="text-sm text-gray-600 space-y-1">
              <p className="font-medium text-gray-900">{address.logradouro}, {address.numero}</p>
              <p>{address.bairro} - {address.cidade}/{address.uf}</p>
              <p>CEP: {address.cep}</p>
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">Informações de endereço não encontradas.</p>
          )}
        </div>

        {/* Ações Rápidas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link 
            href="/" 
            className="flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition-all"
          >
            <ShoppingBag size={20} />
            Continuar Comprando
          </Link>
          
          <Link 
            href="/orders" 
            className="flex items-center justify-center gap-2 bg-white text-gray-700 border font-bold py-3 px-6 rounded-xl hover:bg-gray-50 transition-all"
          >
            Ver Meus Pedidos
            <ArrowRight size={20} />
          </Link>
        </div>
      </main>
    </div>
  )
}