import { createRoot } from 'react-dom/client';
import { App } from './App';
import { Secours } from './ui';
import './index.css';

createRoot(document.getElementById('root')!).render(<Secours><App /></Secours>);
