import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/site.css';
import './styles/variants.css';
import './styles/gallery.css';
import './styles/studio.css';
import { App } from './App';
import { look } from './lib/variant';

// Restore a theme the visitor chose earlier. Without one, the page follows the system setting.
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch {
  /* storage can be unavailable; the system setting still applies */
}

// The paper look is light only; the terminal look is dark only.
if (look === 'paper' || look === 'terminal') {
  document.documentElement.dataset.look = look;
  document.documentElement.dataset.theme = look === 'paper' ? 'light' : 'dark';
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
