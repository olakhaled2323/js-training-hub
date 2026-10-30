/**
 * Home page: the footer buttons open short info dialogs.
 */
(() => {
    'use strict';

    const { showAlert } = JSHub.modal;

    // Content lives in data, not in an if/else chain: adding a footer item
    // means adding one entry here and one button with a matching data-info.
    const FOOTER_INFO = {
        vision: {
            title: 'Vision',
            text: 'To help beginners understand JavaScript in a simple and interactive way, making programming accessible and enjoyable for everyone.',
        },
        mission: {
            title: 'Mission',
            text: 'Provide clear lessons, practical examples, and interactive quizzes to build a strong foundation in JavaScript programming.',
        },
        contact: {
            title: 'Contact Us',
            text: 'Email: olahemdan0@gmail.com',
        },
    };

    // One listener on the list (event delegation) instead of one per button.
    document.querySelector('.site-footer__links')?.addEventListener('click', event => {
        const button = event.target.closest('[data-info]');
        const info = button && FOOTER_INFO[button.dataset.info];
        if (info) showAlert(info.text, info.title);
    });
})();
