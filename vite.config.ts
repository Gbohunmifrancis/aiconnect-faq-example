// Vite serves the page and, beside it, the FAQ MCP server at /api/mcp, in
// development and in preview. The page and its tools share one origin, so the
// browser needs no CORS setup. Same arrangement as the Vue example in
// tensorpass/aiconnect.

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { Connect, Plugin } from 'vite';

import { handleMcp } from './server/mcp.ts';

const serveMcp: Connect.NextHandleFunction = (request, response, next) => {
  handleMcp(request, response).catch(next);
};

function faqTools(): Plugin {
  return {
    name: 'faq-tools',
    configureServer: ({ middlewares }) => {
      middlewares.use('/api/mcp', serveMcp);
    },
    configurePreviewServer: ({ middlewares }) => {
      middlewares.use('/api/mcp', serveMcp);
    },
  };
}

export default defineConfig({ plugins: [react(), faqTools()] });
