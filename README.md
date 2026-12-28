# Keep Lorebooks for SillyTavern

Keeps a separate lorebook selection for every chat.

SillyTavern stores the active lorebooks once for all chats, so switching chats leaves the same books active. With this extension each chat, including group chats, remembers its own selection and restores it when you open it.

## Installation

1. In SillyTavern, open **Extensions → Install extension**.
2. Paste `https://github.com/FrostZapfen/Keep-Lorebooks` and confirm.
3. Reload the page.

## Usage

1. Before opening a chat, select the lorebooks you want everywhere in the normal **World Info** selector and click **★ Set as default**.
2. Open a chat and change the selection as usual. It is saved for that chat.

- Chats without their own selection use the default. If you never set one, they start with no lorebooks active.
- An emptied selection stays empty.
- Branches start with the selection of the chat they came from.
- Lorebooks attached to a character, a persona or a chat ("Chat Lore") are not affected.

## Known limits

- Selections are stored by lorebook name. After renaming a lorebook, select it again in the other chats that use it.
- **Weyland Tavern:** it switches the `Weyland` lorebook back on when you send a message, so include it in your default.
- **Weyland Tavern:** when you delete a chat, it may offer to delete that chat's memory book (`Chat_Book_…`) even though another chat has it selected through this extension. Decline if you still use the book.

## Development

`node test.mjs` runs the self-check.

## License

MIT. See `LICENSE`.
