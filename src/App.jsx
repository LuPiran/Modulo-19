import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import CardProduto from './components/CardProduto.jsx';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    min-height: 100vh;
    font-family: 'Inter', system-ui, sans-serif;
    background: radial-gradient(circle at top, #0f172a 0%, #020617 55%, #070a17 100%);
    color: #f8fafc;
  }
`;

const AppWrapper = styled.main`
  min-height: 100vh;
  padding: 2rem;
`;

const ListaProdutos = styled.section`
  width: min(1100px, 100%);
  margin: 0 auto;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
`;

function App() {
  const produtos = [
    {
      id: 1,
      nome: 'Tênis de Corrida Nimbus',
      preco: 'R$ 399,90',
      descricao: 'Tênis leve com amortecimento para treinos e corridas longas.',
    },
    {
      id: 2,
      nome: 'Mochila Adventure 25L',
      preco: 'R$ 249,90',
      descricao: 'Mochila resistente com compartimentos internos e bolso para notebook.',
    },
    {
      id: 3,
      nome: 'Relógio Smart Pulse',
      preco: 'R$ 599,90',
      descricao: 'Monitoramento de atividades, batimentos e notificações em tempo real.',
    },
  ];

  const [produtosAdicionados, setProdutosAdicionados] = useState({});

  function alternarCarrinho(produtoId) {
    setProdutosAdicionados((estadoAtual) => ({
      ...estadoAtual,
      [produtoId]: !estadoAtual[produtoId],
    }));
  }

  return (
    <>
      <GlobalStyle />
      <AppWrapper>
        <ListaProdutos>
          {produtos.map((produto) => (
            <CardProduto
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              descricao={produto.descricao}
              adicionado={Boolean(produtosAdicionados[produto.id])}
              onToggle={() => alternarCarrinho(produto.id)}
            />
          ))}
        </ListaProdutos>
      </AppWrapper>
    </>
  );
}

export default App;
