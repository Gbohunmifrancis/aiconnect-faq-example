# AI Connect example: a support centre FAQ search in React

A small, standalone example built with [TensorPass AI Connect](https://github.com/tensorpass/aiconnect).
A React support page where the visitor asks a question in AI Connect's chat panel, and the answer is
grounded in the site's own help articles. The visitor's own AI account does the answering: the site
holds no API key and never sees the prompts or answers.

This follows the patterns in AI Connect's own examples: the stateless MCP server and Vite plugin from
`examples/vue`, and the `AiConnectProvider` / `AiChatPanel` wiring and guard policy from
`examples/nextjs`, applied to a different domain (support, not a bookshop) with two tools instead of one.

## What it demonstrates

- **Two read-only MCP tools** over a small knowledge base, served by the app itself at `/api/mcp`:
  - `search_faq(query, category?)` finds help articles by keyword and returns ids, titles and summaries.
  - `get_article(id)` returns the full text of one article, so the model answers from the article,
    not from memory.
- **Tool chaining**: the system instructions tell the model to search first, then read the best match,
  and to say so plainly when no article covers the question instead of guessing.
- **Guard policy** (`src/chatPolicy.ts`): scope, instructions and deny patterns that keep internal
  tool names out of visitor-facing answers, plus sample questions.
- **Tool labels** in the panel ("Searching the help articles", "Reading the article") so visitors see
  what the assistant is doing.
- **No site API key**: answers run on the visitor's ChatGPT, Claude, Gemini or OpenRouter account
  through AI Wallet, or a sign-in in the connect window.

## Run it

```bash
npm install
npm run dev
```

The page is at http://localhost:5173. Open the Support assistant, connect your AI, and ask
"How do I get a refund?" or "I forgot my password". The panel shows the tool labels while the model
calls `search_faq` and `get_article`, then answers from the article text.

To try it, use a desktop browser with AI Wallet installed and one account connected, or choose
Sign in with OpenRouter in the connect window.

Other scripts:

```bash
npm test        # unit tests for the FAQ search and article lookup
npm run build   # typecheck, then production build
npm run preview # serve the build, MCP tools included
```

## The site key (optional)

Every site can create a [site key](https://github.com/tensorpass/aiconnect#the-site-key), which turns
on free answers, Sign in with TensorPass, the Explore listing and the TensorPass connector. Create one
and put it in `.env.local`:

```bash
npx @tensorpass/aiconnect site-key your-site.example
```

```bash
VITE_TENSORPASS_SITE_KEY=tpk_...
```

Restart `npm run dev` after adding it. Without a key the example still runs through AI Wallet or
OpenRouter, and the browser console warns that the key is missing.

## Files

| File | What it does |
|---|---|
| `src/App.tsx` | The page, the `AiConnect` client, `AiConnectProvider` and `AiChatPanel` |
| `src/main.tsx` | React entry point |
| `src/chatPolicy.ts` | Instructions, scope, deny patterns and sample questions for the chat guards |
| `server/faq.ts` | Eight sample help articles plus the keyword search and lookup, unit tested |
| `server/mcp.ts` | The stateless MCP server registering `search_faq` and `get_article` |
| `server/faq.test.ts` | Tests for search ranking, category filtering and article lookup |
| `vite.config.ts` | Vite plugin serving the MCP server at `/api/mcp` beside the page |

## Notes

- The MCP server is stateless over Streamable HTTP: a new `McpServer` and transport per POST, so it
  also runs on hosts that keep nothing between requests. For a production deployment, serve
  `server/mcp.ts` from your own backend route instead of the Vite plugin, and add rate limiting.
- The sample articles are invented for this example. Swap `server/faq.ts` for your real help centre
  content or a database query and the tools stay the same.

## AI use disclosure

This example was built with AI assistance (Muse, by Meta), directed and reviewed by
[Gbohunmi Francis](https://github.com/Gbohunmifrancis), following AI Connect's published examples.
The FAQ content is sample data written for this demo.

## Licence

MIT
