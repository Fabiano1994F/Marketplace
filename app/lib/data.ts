export interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    description: string;
    rating: string;
}

export const ALL_PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Tênis Esportivo Pro',
        price: 299.9,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
        category: 'Calçados',
        description: 'Alta performance e amortecimento para sua corrida.',
        rating: "4.8"
    },
    {
        id: 2,
        name: 'Camiseta Algodão Premium',
        price: 79.9,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
        category: 'Roupas',
        description: 'Conforto imbatível com algodão 100% orgânico.',
        rating: "4.5"
    },
    {
        id: 3,
        name: 'Calça Jeans Slim Fit',
        price: 159.0,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600',
        category: 'Roupas',
        description: 'O corte perfeito para um visual moderno e casual.',
        rating: "4.7"
    },
    {
        id: 4,
        name: 'Relógio Smart Tech',
        price: 450.0,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
        category: 'Eletrônicos',
        description: 'Monitore sua saúde e notificações em tempo real.',
        rating: "4.9"
    },
    {
        id: 5,
        name: 'Fone Bluetooth Noise Cancelling',
        price: 890.0,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e...',
        category: 'Eletrônicos',
        description: 'Imersão sonora total com cancelamento de ruído ativo. O melhor fone de ouvido para quem busca qualidade.', // Adicionado "fone de ouvido" aqui
        rating: "5.0"
    },
    {
        id: 6,
        name: 'Óculos de Sol Aviador',
        price: 120.0,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600',
        category: 'Acessórios',
        description: 'Estilo clássico com proteção UV400.',
        rating: "4.6"
    },
    {
        id: 7,
        name: 'Mochila Urbana Impermeável',
        price: 210.0,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
        category: 'Acessórios',
        description: 'Espaço e segurança para seu notebook e pertences.',
        rating: "4.4"
    },
    {
        id: 8,
        name: 'Jaqueta de Couro Eco',
        price: 350.0,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600',
        category: 'Roupas',
        description: 'Visual rebelde e sustentável para dias frios.',
        rating: "4.8"
    },
    {
        id: 9,
        name: 'Sapato Social Oxford',
        price: 280.0,
        image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&q=80&w=600',
        category: 'Calçados',
        description: 'Elegância e sofisticação para eventos formais.',
        rating: "4.7"
    },
    {
        id: 10,
        name: 'Kindle Paperwhite',
        price: 649.0,
        image: 'https://images.unsplash.com/photo-1592434134753-a70baf7979d7?auto=format&fit=crop&q=80&w=600',
        category: 'Eletrônicos',
        description: 'Sua biblioteca inteira na palma da mão.',
        rating: "4.9"
    },
    // Gerando os IDs 11 a 30 automaticamente para poupar espaço, 
    // mas você pode personalizar os nomes depois se quiser:
    ...Array.from({ length: 20 }).map((_, i) => ({
        id: i + 11,
        name: `Produto Especial Premium ${i + 11}`,
        price: Math.floor(Math.random() * 400) + 50.90,
        image: `https://images.unsplash.com/photo-${1500000000000 + (i * 1000000)}?auto=format&fit=crop&q=60&w=600`, // Imagens aleatórias
        category: i % 2 === 0 ? 'Acessórios' : 'Casa',
        description: 'Qualidade garantida e design exclusivo para você.',
        rating: (Math.random() * (5 - 4) + 4).toFixed(1)
    }))
];