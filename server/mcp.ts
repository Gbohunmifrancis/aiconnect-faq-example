// The support centre's MCP server: two read-only tools over a small FAQ
// knowledge base. It is stateless over Streamable HTTP, with a new server and
// transport for each POST, following the pattern in TensorPass AI Connect's
// own examples (examples/vue/server/bookshop.ts in tensorpass/aiconnect).

import type { IncomingMessage, ServerResponse } from 'node:http';

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';

import { getArticle, searchFaq } from './faq.ts';

const CATEGORIES = ['billing', 'account', 'getting-started', 'troubleshooting'] as const;

function faqServer(): McpServer {
  const server = new McpServer({ name: 'faq-support', version: '0.1.0' });

  server.registerTool('search_faq', {
    title: 'Search the FAQ',
    description:
      'Search support articles by keywords, optionally within one category. Returns article ids, titles and summaries. Call get_article with an id to read the full answer.',
    inputSchema: {
      query: z.string().describe('Keywords from the visitor question, for example "refund" or "forgot password".'),
      category: z.enum(CATEGORIES).optional().describe('Only search this category. Leave it out to search all categories.'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, ({ query, category }) => {
    const found = searchFaq(query, category);
    return { content: [{ type: 'text' as const, text: JSON.stringify(found) }] };
  });

  server.registerTool('get_article', {
    title: 'Read a support article',
    description: 'Read the full text of one support article by the id returned from search_faq.',
    inputSchema: {
      id: z.string().describe('The article id, for example "refund-policy".'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, ({ id }) => {
    const article = getArticle(id);
    if (!article) {
      return {
        content: [{ type: 'text' as const, text: `No article with id "${id}". Search first with search_faq.` }],
        isError: true,
      };
    }
    return { content: [{ type: 'text' as const, text: JSON.stringify(article) }] };
  });

  return server;
}

export async function handleMcp(request: IncomingMessage, response: ServerResponse): Promise<void> {
  if (request.method !== 'POST') {
    response.writeHead(405, { Allow: 'POST' }).end();
    return;
  }

  const server = faqServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });

  // Closing the server closes its transport too.
  response.on('close', () => void server.close());

  await server.connect(transport);
  await transport.handleRequest(request, response);
}
