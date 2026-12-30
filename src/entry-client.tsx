import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import './styles.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

const root = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;
// Built pages already contain their HTML, so React only wakes them up; in development it draws from scratch.
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
