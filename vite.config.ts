import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import App from './src/App.tsx';

export default defineConfig({
  base: './',
  build: { outDir: 'build' },
  plugins: [
    {
      name: 'render-portfolio',
      transformIndexHtml: {
        order: 'pre',
        handler: html => html.replace('<!--portfolio-->', () => renderToStaticMarkup(createElement(App))),
      },
    },
    viteSingleFile(),
  ],
});
