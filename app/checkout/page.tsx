'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation' // Importamos o roteador
import { Header } from '../../components/layout/Header'

export default function CheckoutPage() {
  const router = useRouter() // Inicializamos o hook de navegação
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    cep: '',
    logradouro: '',
    bairro: '',
    cidade: '',
    uf: '',
    numero: '',
    complemento: ''
  })

  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const cep = e.target.value.replace(/\D/g, '')
    setFormData({ ...formData, cep })

    if (cep.length === 8) {
      setLoading(true)
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
        const data = await res.json()
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            logradouro: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            uf: data.uf
          }))
          document.getElementById('numero')?.focus()
        }
      } catch (error) {
        console.error("Erro ao buscar CEP", error)
      } finally {
        setLoading(false)
      }
    }
  }

  // Função disparada ao clicar no botão
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validação simples: verificar se o CEP e o número foram preenchidos
    if (!formData.cep || !formData.numero) {
      alert("Por favor, preencha o CEP e o número da residência.")
      return
    }

    // Opcional: Salvar os dados no localStorage para usar na tela de pagamento
    localStorage.setItem('@MeuMarketplace:address', JSON.stringify(formData))

    // Redireciona para a pasta /checkout/payment
    router.push('/checkout/payment')
  }

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Header />
      <main className="container mx-auto px-4 py-10 max-w-2xl">
        <h1 className="text-3xl font-bold mb-8 text-center">Dados de Entrega</h1>

        {/* Adicionado o onSubmit aqui */}
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">Onde vamos entregar?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <label className="text-xs font-bold text-gray-500 uppercase">CEP</label>
              <input
                required
                type="text"
                maxLength={8}
                value={formData.cep}
                onChange={handleCepChange}
                placeholder="00000000"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {loading && <span className="absolute right-3 bottom-3 text-xs text-blue-500 animate-pulse">Buscando...</span>}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Cidade</label>
              <input
                type="text"
                readOnly
                value={formData.cidade}
                className="w-full p-3 border rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Rua / Logradouro</label>
            <input
              required
              type="text"
              value={formData.logradouro}
              onChange={(e) => setFormData({...formData, logradouro: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Número</label>
              <input
                required
                id="numero"
                type="text"
                value={formData.numero}
                onChange={(e) => setFormData({...formData, numero: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Bairro</label>
              <input
                required
                type="text"
                value={formData.bairro}
                onChange={(e) => setFormData({...formData, bairro: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors mt-4 shadow-lg active:scale-[0.98]"
          >
            Continuar para o Pagamento
          </button>
        </form>
      </main>
    </div>
  )
}