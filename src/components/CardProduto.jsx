import styled from 'styled-components';

const CardContainer = styled.section`
  width: min(360px, 100%);
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InformacoesProduto = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const NomeProduto = styled.h2`
  font-size: 1.25rem;
  color: #212529;
`;

const PrecoProduto = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: #495057;
`;

const DescricaoProduto = styled.p`
  font-size: 0.95rem;
  color: #6c757d;
  line-height: 1.4;
`;

const BotaoAdicionar = styled.button`
  width: 100%;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  transition: opacity 150ms ease;
  background: ${({ adicionado }) => (adicionado ? '#198754' : '#6c757d')};

  &:hover {
    opacity: 0.92;
  }
`;

function CardProduto({ nome, preco, descricao, adicionado, onToggle }) {
  return (
    <CardContainer>
      <InformacoesProduto>
        <NomeProduto>{nome}</NomeProduto>
        <PrecoProduto>{preco}</PrecoProduto>
        <DescricaoProduto>{descricao}</DescricaoProduto>
      </InformacoesProduto>

      <BotaoAdicionar adicionado={adicionado} onClick={onToggle}>
        Adicionar ao carrinho
      </BotaoAdicionar>
    </CardContainer>
  );
}

export default CardProduto;
