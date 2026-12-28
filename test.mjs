// Run: node test.mjs
import assert from 'node:assert/strict';

const listeners = {};
const books = ['A', 'B', 'C'].map((textContent, i) => ({ value: String(i), textContent, selected: false }));
const ctx = {
    chatId: undefined, chatMetadata: {}, extensionSettings: {}, saves: 0,
    saveMetadata: async () => { ctx.saves++; }, saveSettingsDebounced() {},
    eventSource: { on: (event, fn) => { listeners[event] = fn; } },
    eventTypes: { CHAT_CHANGED: 'chat', WORLDINFO_SETTINGS_UPDATED: 'wi' },
};
let saveDefault;
const element = { on: (_, fn) => { saveDefault = fn; return element; }, appendTo() {}, trigger: () => listeners.wi() };
Object.assign(globalThis, {
    SillyTavern: { getContext: () => ctx }, document: { getElementById: () => ({ options: books }) },
    $: () => element, toastr: { success() {} },
});
await import('./index.js');

const active = () => books.filter(b => b.selected).map(b => b.textContent).join('');
const pick = names => { books.forEach(b => { b.selected = names.includes(b.textContent); }); listeners.wi(); };
const open = (chatId, chatMetadata) => { Object.assign(ctx, { chatId, chatMetadata }); listeners.chat(); };

pick('C');
saveDefault();
assert.equal(ctx.saves, 0, 'nothing is saved without an open chat');

const one = {}, two = {};
open('one', one);
assert.equal(active(), 'C', 'a chat without its own selection gets the default');
pick('AB');
open('two', two);
assert.equal(active(), 'C');
assert.deepEqual(two, {}, 'loading the default does not store it in the chat');
pick('');
open('one', one);
assert.equal(active(), 'AB');
open('two', two);
assert.equal(active(), '', 'an emptied selection stays empty');
assert.equal(ctx.saves, 2, 'loading a chat does not save it');
console.log('ok');
