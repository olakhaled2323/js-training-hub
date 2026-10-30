/**
 * Small DOM helpers shared by every page.
 */
(() => {
    'use strict';

    // Single global namespace shared by the site's scripts (loaded first).
    window.JSHub = window.JSHub || {};

    /**
     * Create an element with an optional class and text.
     * Text is set with textContent (never innerHTML), so user input can't inject HTML.
     *
     * @param {string} tag
     * @param {string} [className]
     * @param {string} [text]
     * @returns {HTMLElement}
     */
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    /**
     * Restart a CSS animation class on an element (e.g. to flash a result again).
     * Reading offsetWidth forces a reflow, so removing and re-adding the class
     * is seen by the browser as a fresh start.
     *
     * @param {HTMLElement} node
     * @param {string} className
     */
    function replayAnimation(node, className) {
        node.classList.remove(className);
        void node.offsetWidth;
        node.classList.add(className);
    }

    /**
     * "smooth" scrolling, unless the user has asked the OS to reduce motion.
     * (CSS prefers-reduced-motion doesn't affect scrolling started from JS.)
     *
     * @returns {ScrollBehavior}
     */
    function scrollBehavior() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    }

    JSHub.dom = { el, replayAnimation, scrollBehavior };
})();
