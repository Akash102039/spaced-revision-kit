import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import * as scheduler from '../src/scheduler.mjs';

test('the browser Add Card handler keeps a full deck intact', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const app = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]
    .replace(/^\s*import .*;[\r\n]+/, '');
  const makeElement = () => ({
    value: '', textContent: '', handlers: {},
    addEventListener(name, fn) { this.handlers[name] = fn; },
    replaceChildren() {}, append() {}
  });
  const elements = new Map();
  const deck = Array.from({ length: scheduler.MAX_DECK_SIZE - 1 }, (_, i) =>
    scheduler.createCard({ id: String(i), front: 'Q', back: 'A' }));
  let persisted = JSON.stringify(deck);
  let writes = 0;
  const get = id => {
    if (!elements.has(id)) elements.set(id, makeElement());
    return elements.get(id);
  };
  runInNewContext(app, {
    ...scheduler,
    document: { getElementById: get, createElement: makeElement },
    localStorage: {
      getItem: () => persisted,
      setItem: (_, value) => { persisted = value; writes += 1; }
    }
  });

  const submit = () => get('add').handlers.submit({ preventDefault() {} });
  get('front').value = 'Last question';
  get('back').value = 'Last answer';
  submit();
  assert.equal(JSON.parse(persisted).length, scheduler.MAX_DECK_SIZE);
  assert.equal(writes, 1);
  const fullDeck = persisted;

  get('front').value = 'Keep this question';
  get('back').value = 'Keep this answer';
  submit();
  assert.equal(get('front').value, 'Keep this question');
  assert.equal(get('back').value, 'Keep this answer');
  assert.match(get('formStatus').textContent, /Deck full/);
  assert.equal(writes, 1);
  assert.equal(persisted, fullDeck);
  assert.equal(get('total').textContent, scheduler.MAX_DECK_SIZE);
});
