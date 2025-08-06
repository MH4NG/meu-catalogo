import { useState } from 'react';
import PropTypes from 'prop-types';

const FormularioProduto = ({ onAdicionarProduto, carregandoAdicao = false }) => {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!nome || !preco || !descricao) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome,
      preco: parseFloat(preco).toFixed(2),
      descricao,
      imagem: imagem || 'https://via.placeholder.com/300x200?text=Sem+Imagem'
    };

    onAdicionarProduto(novoProduto);
    
    // resetar o formulário
    setNome('');
    setPreco('');
    setDescricao('');
    setImagem('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Adicionar Novo Produto</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nome do Produto *
          </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite o nome do produto"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Preço *
          </label>
          <input
            type="number"
            step="0.01"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descrição *
          </label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Descreva o produto"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL da Imagem (opcional)
          </label>
          <input
            type="url"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://exemplo.com/imagem.jpg"
          />
        </div>

        <button
          type="submit"
          onClick={handleSubmit}
          disabled={carregandoAdicao}
          className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
            carregandoAdicao 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700'
          } text-white`}
        >
          {carregandoAdicao ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Adicionando...
            </div>
          ) : (
            'Adicionar Produto'
          )}
        </button>
      </div>
    </div>
  );
};

FormularioProduto.propTypes = {
  onAdicionarProduto: PropTypes.func.isRequired,
  carregandoAdicao: PropTypes.bool
};

export default FormularioProduto;