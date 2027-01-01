import fs from 'node:fs';
import path from 'node:path';

const INCLUDE = /\{\{\s*include:([a-z0-9-]+)\s*\}\}/g;

/**
 * Insert shared HTML fragments at development and build time.
 * Pages remain static, readable HTML after the production build.
 */
export function htmlPartials(root) {
  const partialsDir = path.resolve(root, 'src/partials');

  function render(html) {
    return html.replace(INCLUDE, (_, name) => {
      const file = path.join(partialsDir, `${name}.html`);
      if (!fs.existsSync(file)) throw new Error(`Unknown HTML partial: ${name}`);
      return fs.readFileSync(file, 'utf8').trim();
    });
  }

  return {
    name: 'html-partials',
    enforce: 'pre',
    transformIndexHtml: {
      order: 'pre',
      handler: render,
    },
    configureServer(server) {
      server.watcher.add(partialsDir);
      server.watcher.on('change', (file) => {
        if (file.startsWith(partialsDir + path.sep)) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}
