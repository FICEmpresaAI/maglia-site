import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';

import './styles/main.css';
import './styles/home-inline-1.css';
import './styles/maglia.css';
import './styles/home-inline-2.css';

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>
);
