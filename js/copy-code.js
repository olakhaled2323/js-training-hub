/**
 * Adds a "Copy" button to every code block (<pre class="code">).
 */
(() => {
    'use strict';

    const { el } = JSHub.dom;

    const FEEDBACK_MS = 1500;

    /**
     * @param {ParentNode} [root=document]
     */
    function addCopyButtons(root = document) {
        root.querySelectorAll('pre.code').forEach(pre => {
            // Wrap the <pre> so the button sits on the wrapper and doesn't
            // scroll away when a long line scrolls horizontally.
            const wrap = el('div', 'code-wrap');
            pre.before(wrap);
            wrap.append(pre);

            const button = el('button', 'code-wrap__copy', 'Copy');
            button.type = 'button';
            button.setAttribute('aria-label', 'Copy code');
            wrap.append(button);

            let resetTimer;
            button.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(pre.textContent);
                    button.textContent = 'Copied!';
                } catch {
                    // Clipboard API is blocked (old browser, or page not served over HTTPS).
                    button.textContent = 'Press Ctrl+C';
                }
                // Restart the timer if the button is clicked again quickly.
                clearTimeout(resetTimer);
                resetTimer = setTimeout(() => {
                    button.textContent = 'Copy';
                }, FEEDBACK_MS);
            });
        });
    }

    JSHub.copyCode = { addCopyButtons };
})();
