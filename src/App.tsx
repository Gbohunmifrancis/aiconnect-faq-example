import { useState } from 'react';

import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

import { chatPolicy } from './chatPolicy.ts';

// The site key is public, so inlining it in the browser bundle fits it.
// Without one the chat still works with AI Wallet or a sign-in to OpenRouter,
// and the console warns that the key is missing. See the README.
function createClient() {
  return new AiConnect({ siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY });
}

const TOPICS = [
  { title: 'Billing', text: 'Refunds, cancellations, and failed payments.' },
  { title: 'Account', text: 'Passwords, email changes, and sign-in help.' },
  { title: 'Getting started', text: 'Inviting your team and exporting your data.' },
  { title: 'Troubleshooting', text: 'Loading problems and missing notifications.' },
];

export function App() {
  // One client for the page load.
  const [client] = useState(createClient);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 760, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1>Support centre</h1>
      <p>
        Ask the assistant a support question. It searches this site&apos;s help articles through two
        read-only MCP tools, <code>search_faq</code> and <code>get_article</code>, and answers on your
        own AI account. The site holds no API key and never sees your prompts.
      </p>

      <AiConnectProvider client={client} locale="en">
        <AiChatPanel
          mcp="/api/mcp"
          system={chatPolicy.instructions}
          guards={chatPolicy}
          title="Support assistant"
          suggestions={chatPolicy.sampleQuestions}
          toolLabels={{ search_faq: 'Searching the help articles', get_article: 'Reading the article' }}
          credit
        />
      </AiConnectProvider>

      <h2>Browse topics</h2>
      <ul>
        {TOPICS.map((topic) => (
          <li key={topic.title}>
            <strong>{topic.title}.</strong> {topic.text}
          </li>
        ))}
      </ul>
    </main>
  );
}
