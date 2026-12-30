import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { PAGES, abs, llmsFull, llmsTxt, localize, markdownFiles, schemaFor } from './lib/seo';
import { SITE } from './lib/site';

export { PAGES, SITE, abs, llmsFull, llmsTxt, localize, markdownFiles, schemaFor };
/** The HTML of one page, used when the site is built so every page is a real file search engines can read. */
export const render = (path: string) => renderToString(<StaticRouter location={path}><App /></StaticRouter>);
