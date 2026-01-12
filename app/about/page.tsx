'use client'
import { Header } from '../../components/layout/Header';
import { ShieldCheck, Truck, Users, Award, Heart, Zap } from 'lucide-react';
import Link from 'next/link';

const STATS = [
  { label: 'Clientes Felizes', value: '50k+', icon: <Users size={24} /> },
  { label: 'Produtos Entregues', value: '120k+', icon: <Truck size={24} /> },
  { label: 'Anos no Mercado', value: '5+', icon: <Award size={24} /> },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      
      <main>
        {/* --- HERO SECTION --- */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4 text-center space-y-6">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest">
              Nossa História
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              Inovando a forma de <br /> <span className="text-blue-600">comprar online.</span>
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
              Nascemos em 2021 com o propósito de conectar pessoas aos melhores produtos globais, com foco em curadoria premium e entrega recorde.
            </p>
          </div>
        </section>

        {/* --- STATS SECTION --- */}
        <section className="container mx-auto px-4 -mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATS.map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-center text-center space-y-2">
                <div className="text-blue-600 bg-blue-50 p-4 rounded-2xl mb-2">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-black text-gray-900">{stat.value}</h3>
                <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- MISSÃO & VALORES --- */}
        <section className="container mx-auto px-4 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-600/5 rounded-[3rem] blur-2xl group-hover:bg-blue-600/10 transition-all" />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" 
                alt="Nossa Equipe" 
                className="relative rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-black text-gray-900 tracking-tight">Compromisso com a <span className="text-blue-600">Excelência.</span></h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Não somos apenas um marketplace. Somos curadores. Cada item em nosso catálogo passa por um rigoroso teste de qualidade antes de chegar à sua porta.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="flex gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <div className="text-blue-600"><ShieldCheck size={32} /></div>
                  <div>
                    <h4 className="font-black text-gray-900">Segurança Total</h4>
                    <p className="text-sm text-gray-500">Seus dados e pagamentos protegidos com as tecnologias de criptografia mais avançadas.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <div className="text-blue-600"><Heart size={32} /></div>
                  <div>
                    <h4 className="font-black text-gray-900">Foco no Cliente</h4>
                    <p className="text-sm text-gray-500">Suporte humanizado disponível 24/7 para garantir que sua experiência seja impecável.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <div className="text-blue-600"><Zap size={32} /></div>
                  <div>
                    <h4 className="font-black text-gray-900">Agilidade Real</h4>
                    <p className="text-sm text-gray-500">Logística inteligente para que você receba suas compras no menor tempo possível.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CTA FINAL --- */}
        <section className="container mx-auto px-4 pb-24">
          <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center text-white space-y-8 relative overflow-hidden">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight relative z-10">
              Pronto para a sua <br /> melhor compra?
            </h2>
            <div className="flex justify-center relative z-10">
              <Link href="/products">
                <button className="bg-white text-blue-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-gray-100 transition-all shadow-2xl active:scale-95">
                  Começar a Comprar
                </button>
              </Link>
            </div>
            
            {/* Decoração de fundo (Efeito de luz) */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
          </div>
        </section>
      </main>
    </div>
  );
}