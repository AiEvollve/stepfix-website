import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { ROUTES, SITE, metaFor } from './lib/site';

export { ROUTES, SITE, metaFor };
/** The HTML of one page, used when the site is built so every page is a real file search engines can read. */
export const render = (path: string) => renderToString(<StaticRouter location={path}><App /></StaticRouter>);
