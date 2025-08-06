import PropTypes from 'prop-types';

const ProdutoCard = ({ nome, preco, imagem, descricao }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <img 
        src={imagem} 
        alt={nome}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{nome}</h3>
      <p className="text-2xl font-bold text-green-600 mb-2">R$ {preco}</p>
      <p className="text-gray-600 text-sm">{descricao}</p>
    </div>
  );
};

ProdutoCard.propTypes = {
  nome: PropTypes.string.isRequired,
  preco: PropTypes.string.isRequired,
  imagem: PropTypes.string.isRequired,
  descricao: PropTypes.string.isRequired
};

export default ProdutoCard;