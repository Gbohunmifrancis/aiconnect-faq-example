export interface FaqArticle {
  id: string;
  title: string;
  category: 'billing' | 'account' | 'getting-started' | 'troubleshooting';
  summary: string;
  body: string;
  keywords: string[];
}

export const ARTICLES: FaqArticle[] = [
  {
    id: 'reset-password',
    title: 'Reset your password',
    category: 'account',
    summary: 'How to reset a forgotten password and what to do if the reset email does not arrive.',
    body: 'Open the sign-in page, choose Forgot password, and enter the email address on the account. A reset link is sent to that address and expires after 60 minutes. If it does not arrive, check spam, confirm the address has no typing error, then request a new link. Requesting a new link invalidates earlier links.',
    keywords: ['password', 'forgot', 'login', 'sign in', 'reset email'],
  },
  {
    id: 'change-email',
    title: 'Change your account email',
    category: 'account',
    summary: 'Update the email address used for sign-in and notifications.',
    body: 'Go to Settings, then Account, then Email. Enter the new address and confirm with your current password. A verification message is sent to the new address. The old address keeps working until the new one is verified.',
    keywords: ['email', 'address', 'account', 'verify'],
  },
  {
    id: 'refund-policy',
    title: 'Refunds and cancellations',
    category: 'billing',
    summary: 'When a subscription can be refunded and how to cancel before renewal.',
    body: 'Monthly plans can be cancelled at any time and stay active until the end of the paid period. A refund is available within 14 days of the first payment if the service was not used after payment. To cancel, open Settings, then Billing, then Cancel plan, and keep the confirmation email.',
    keywords: ['refund', 'cancel', 'subscription', 'billing', 'renewal'],
  },
  {
    id: 'payment-failed',
    title: 'A payment failed',
    category: 'billing',
    summary: 'Why a card payment may fail and how to retry safely.',
    body: 'A payment can fail because the card expired, the bank declined it, or the billing address does not match the card. Update the card in Settings, then Billing, then retry once. Do not retry repeatedly, as some banks treat repeated attempts as suspicious. Access continues during a 7 day grace period.',
    keywords: ['payment', 'card', 'declined', 'failed', 'retry'],
  },
  {
    id: 'invite-team',
    title: 'Invite your team',
    category: 'getting-started',
    summary: 'Add teammates and choose what each person can do.',
    body: 'Open Settings, then Team, then Invite. Enter an email address and pick a role: Admin can manage billing and members, Editor can change content, and Viewer can only read. Invitations expire after 7 days and can be resent from the Team page.',
    keywords: ['invite', 'team', 'members', 'roles', 'admin'],
  },
  {
    id: 'export-data',
    title: 'Export your data',
    category: 'getting-started',
    summary: 'Download a copy of your workspace data as CSV and JSON.',
    body: 'Open Settings, then Data, then Export. Choose CSV for spreadsheets or JSON for a full structured copy. Large exports are prepared in the background and a download link is emailed when ready. The link expires after 24 hours.',
    keywords: ['export', 'download', 'csv', 'json', 'data'],
  },
  {
    id: 'app-not-loading',
    title: 'The app is not loading',
    category: 'troubleshooting',
    summary: 'First checks when pages stay blank or keep spinning.',
    body: 'Refresh once, then try a private window to rule out a browser extension. Clear the site data for this domain if the private window works. If every visitor sees the same problem, check the status page before changing settings, as an outage needs no action on your side.',
    keywords: ['loading', 'blank', 'spinning', 'error', 'outage'],
  },
  {
    id: 'notifications-missing',
    title: 'Notifications are not arriving',
    category: 'troubleshooting',
    summary: 'Check notification settings, spam filters, and muted channels.',
    body: 'Open Settings, then Notifications, and confirm the events you want are switched on. Check spam and any mail filter that moves automated messages. If a team channel is muted, mentions still arrive but routine updates do not.',
    keywords: ['notifications', 'email', 'spam', 'alerts', 'muted'],
  },
];

export function searchFaq(query: string, category?: FaqArticle['category']): Array<Omit<FaqArticle, 'body'>> {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return ARTICLES
    .filter((article) => !category || article.category === category)
    .map((article) => {
      const haystack = [article.title, article.summary, article.category, ...article.keywords].join(' ').toLowerCase();
      const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
      return { article, score };
    })
    .filter(({ score }) => terms.length === 0 || score > 0)
    .sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title))
    .map(({ article }) => {
      const { body: _body, ...rest } = article;
      return rest;
    });
}

export function getArticle(id: string): FaqArticle | undefined {
  return ARTICLES.find((article) => article.id === id);
}
