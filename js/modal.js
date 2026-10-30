/**
 * Accessible replacements for window.alert() and window.prompt(),
 * built on the native <dialog> element.
 *
 * Why <dialog>: showModal() gives us, for free, what the old version did by hand:
 * focus is trapped inside, Esc closes it, the page behind is inert, and focus
 * returns to the button that opened it.
 *
 * Both functions return a Promise, so callers can write
 *   const name = await showPrompt('What is your name?');
 * which reads like the built-in prompt() but doesn't block the page.
 */
(() => {
    'use strict';

    const { el } = JSHub.dom;

    let dialogCount = 0;

    /**
     * Build, open and clean up one dialog.
     *
     * @param {object} options
     * @param {string} options.title
     * @param {'dialog' | 'alertdialog'} options.role
     * @param {(close: (value: string | null) => void, ids: { title: string, desc: string }) =>
     *   { body: Node[], actions: Node[], form?: HTMLFormElement }} options.render
     * @returns {Promise<string | null>} the value passed to close(), or null if dismissed
     */
    function openDialog({ title, role, render }) {
        return new Promise(resolve => {
            const id = `modal-${++dialogCount}`;
            const ids = { title: `${id}-title`, desc: `${id}-desc` };

            const dialog = el('dialog', 'modal');
            dialog.setAttribute('role', role);
            dialog.setAttribute('aria-labelledby', ids.title);

            let result = null;
            const close = value => {
                result = value;
                dialog.close();
            };

            const heading = el('h2', 'modal__title', title);
            heading.id = ids.title;
            const closeButton = el('button', 'modal__close', '×');
            closeButton.type = 'button';
            closeButton.setAttribute('aria-label', 'Close');
            closeButton.addEventListener('click', () => close(null));

            const header = el('div', 'modal__header');
            header.append(heading, closeButton);

            const { body, actions, form } = render(close, ids);
            const bodyEl = el('div', 'modal__body');
            bodyEl.append(...body);
            // Screen readers read the message together with the title when the dialog opens.
            if (body.some(node => node.id === ids.desc)) {
                dialog.setAttribute('aria-describedby', ids.desc);
            }
            const footer = el('div', 'modal__footer');
            footer.append(...actions);

            // A prompt wraps body + footer in a <form>, so Enter submits it natively.
            const content = form ?? document.createDocumentFragment();
            content.append(bodyEl, footer);
            dialog.append(header, content);

            // Close when clicking the dark backdrop. Clicks on the backdrop target the
            // <dialog> itself; requiring the press to *start* there too means
            // selecting text in the input and releasing outside doesn't close it.
            let pressedBackdrop = false;
            dialog.addEventListener('pointerdown', event => {
                pressedBackdrop = event.target === dialog;
            });
            dialog.addEventListener('click', event => {
                if (pressedBackdrop && event.target === dialog) close(null);
            });

            // Fires for every way of closing: buttons, Esc, backdrop.
            dialog.addEventListener(
                'close',
                () => {
                    dialog.remove();
                    resolve(result);
                },
                { once: true },
            );

            document.body.append(dialog);
            dialog.showModal();
        });
    }

    /**
     * Show a message. Resolves once the user dismisses it.
     *
     * @param {string} message
     * @param {string} [title]
     * @returns {Promise<void>}
     */
    async function showAlert(message, title = 'Alert') {
        await openDialog({
            title,
            role: 'alertdialog',
            render: (close, ids) => {
                const text = el('p', 'modal__message', message);
                text.id = ids.desc;
                const ok = el('button', 'btn btn--gradient', 'OK');
                ok.type = 'button';
                ok.autofocus = true;
                ok.addEventListener('click', () => close('ok'));
                return { body: [text], actions: [ok] };
            },
        });
    }

    /**
     * Ask the user for text, like window.prompt().
     *
     * @param {string} question - shown as the dialog title and used as the input's label
     * @returns {Promise<string | null>} the text entered, or null if cancelled (same as prompt())
     */
    function showPrompt(question) {
        return openDialog({
            title: question,
            role: 'dialog',
            render: (close, ids) => {
                const form = el('form');
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    close(input.value);
                });

                const input = el('input', 'modal__input');
                input.type = 'text';
                input.placeholder = 'Enter your answer...';
                input.autocomplete = 'off';
                input.autofocus = true;
                input.setAttribute('aria-labelledby', ids.title);

                const cancel = el('button', 'btn btn--secondary', 'Cancel');
                cancel.type = 'button';
                cancel.addEventListener('click', () => close(null));
                const submit = el('button', 'btn btn--gradient', 'Submit');
                submit.type = 'submit';

                return { body: [input], actions: [cancel, submit], form };
            },
        });
    }

    JSHub.modal = { showAlert, showPrompt };
})();
