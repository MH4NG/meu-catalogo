import { useState, useEffect } from 'react';
import ProdutoCard from '../ProdutoCard';
import FormularioProduto from '../FormularioProduto';

const produtosMockados = [
    {
      id: 1,
      nome: "Smartphone Galaxy",
      preco: "899.99",
      descricao: "Smartphone com tela de 6.1 polegadas, 128GB de armazenamento e câmera tripla.",
      imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      nome: "Notebook Gamer",
      preco: "2499.99",
      descricao: "Notebook para jogos com processador Intel i7, 16GB RAM e placa de vídeo dedicada.",
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      nome: "Fones Bluetooth",
      preco: "299.99",
      descricao: "Fones de ouvido sem fio com cancelamento de ruído e bateria de longa duração.",
      imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      nome: "Smart TV 55\"",
      preco: "1899.99",
      descricao: "Smart TV 4K de 55 polegadas com sistema Android TV e controle por voz.",
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop"
    }
  ];

const Catalogo = () => {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [adicionandoProduto, setAdicionandoProduto] = useState(false);


  useEffect(() => {
    const carregarProdutos = () => {
      setTimeout(() => {
        setProdutos(produtosMockados);
        setCarregando(false);
      }, 2000);
    };

    carregarProdutos();
  }, []);

  const adicionarProduto = (novoProduto) => {
    setAdicionandoProduto(true);
    
    setTimeout(() => {
      setProdutos(produtosAnteriores => [...produtosAnteriores, novoProduto]);
      setAdicionandoProduto(false);
    }, 1000); 
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Catálogo de Produtos
          </h1>
          <p className="text-gray-600">
            Explore nossos produtos e adicione novos itens ao catálogo
          </p>
        </header>

        <FormularioProduto 
          onAdicionarProduto={adicionarProduto} 
          carregandoAdicao={adicionandoProduto}
        />

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Produtos Disponíveis ({produtos.length})
          </h2>
          
          {carregando ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600 text-lg">Carregando produtos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {produtos.map(produto => (
                <ProdutoCard
                  key={produto.id}
                  nome={produto.nome}
                  preco={produto.preco}
                  imagem={produto.imagem}
                  descricao={produto.descricao}
                />
              ))}
            </div>
          )}

          {!carregando && produtos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Nenhum produto encontrado. Adicione o primeiro produto!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalogo;