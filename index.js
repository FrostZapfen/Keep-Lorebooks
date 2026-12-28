const KEY = 'chat_lorebooks';
const context = () => SillyTavern.getContext();
const options = () => [...document.getElementById('world_info').options].filter(o => o.value !== '');
const selection = () => options().filter(o => o.selected).map(o => o.textContent);

// Last selection loaded or saved: the settings event also fires for our own changes and for unrelated sliders.
let known = '';

// shortcut: books are stored by name, a renamed book drops out of all chats but the open one; upgrade if core gets a rename event.
function onChatChanged() {
    const { chatId, chatMetadata, extensionSettings } = context();
    if (!chatId) return;

    const wanted = chatMetadata[KEY] ?? extensionSettings[KEY]?.default ?? [];
    const before = JSON.stringify(selection());
    for (const option of options()) option.selected = wanted.includes(option.textContent);
    known = JSON.stringify(selection());
    if (known !== before) $('#world_info').trigger('change');
}

async function onSelectionChanged() {
    const { chatId, chatMetadata, saveMetadata } = context();
    const names = selection();
    if (!chatId || JSON.stringify(names) === known) return;

    known = JSON.stringify(names);
    chatMetadata[KEY] = names;
    // Not debounced: the debounced save is dropped when the user switches characters right away.
    await saveMetadata();
}

function saveDefault() {
    const { extensionSettings, saveSettingsDebounced } = context();
    const names = selection();
    extensionSettings[KEY] = { default: names };
    saveSettingsDebounced();
    toastr.success(names.join(', ') || 'No lorebooks', 'Default for chats without their own selection', { escapeHtml: true });
}

const { eventSource, eventTypes } = context();
eventSource.on(eventTypes.CHAT_CHANGED, onChatChanged);
eventSource.on(eventTypes.WORLDINFO_SETTINGS_UPDATED, onSelectionChanged);

$('<div id="chat_lorebooks_default" class="menu_button menu_button_icon" title="Use the current selection for all chats that have no selection of their own"><i class="fa-solid fa-star"></i><span>Set as default</span></div>')
    .on('click', saveDefault)
    .appendTo('#WIMultiSelector');
