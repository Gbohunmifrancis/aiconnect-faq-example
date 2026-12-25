// Guard values for the chat, shared shape with the Next.js example in
// tensorpass/aiconnect (lib/chatPolicy.ts). Public facts only: the page sends
// the instructions from the visitor's browser, where anyone can read them.

import type { GuardPolicy } from '@tensorpass/aiconnect/guards';

export const chatPolicy = {
  instructions: [
    'You answer support questions for this product using its help articles.',
    'Call search_faq first, then get_article for the best match, and answer only from the article text it returns.',
    'If no article covers the question, say so plainly and suggest contacting support, instead of guessing.',
    'Answer in the visitor\'s language, in a few short steps.',
  ].join(' '),

  scope: 'The support articles of this product',

  // Internal names kept out of the answers. A visitor needs the answer, not
  // the names of the tools that found it.
  denyPatterns: ['search_faq', 'get_article'],

  sampleQuestions: ['How do I get a refund?', 'I forgot my password', 'How do I export my data?'],
} satisfies GuardPolicy & { instructions: string; sampleQuestions: string[] };
