import assert from 'node:assert/strict';
import test from 'node:test';

import { getArticle, searchFaq } from './faq.ts';

test('search_faq finds the refund article by keyword', () => {
  const found = searchFaq('refund');
  assert.equal(found[0]?.id, 'refund-policy');
  assert.equal('body' in found[0], false);
});

test('search_faq respects the category filter', () => {
  const found = searchFaq('email', 'account');
  assert.ok(found.length > 0);
  assert.ok(found.every((article) => article.category === 'account'));
});

test('get_article returns the full body and misses cleanly', () => {
  assert.match(getArticle('reset-password')?.body ?? '', /60 minutes/);
  assert.equal(getArticle('no-such-article'), undefined);
});
