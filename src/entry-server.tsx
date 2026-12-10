import { renderToString } from 'react-dom/server';
import App from './App';
import { ROUTE_META } from './data/marvelTechData';

export { ROUTE_META };

export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}
