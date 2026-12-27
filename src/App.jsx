import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Profissionais from './pages/Profissionais';
import Proposta from './pages/Proposta';
import Conteudo from './pages/Conteudo';
import ConteudoArticle from './pages/ConteudoArticle';
import Servico from './pages/Servico';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/profissionais" element={<Profissionais />} />
        <Route path="/proposta" element={<Proposta />} />
        <Route path="/conteudo" element={<Conteudo />} />
        <Route path="/conteudo/:slug" element={<ConteudoArticle />} />
        <Route path="/servicos/:slug" element={<Servico />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
