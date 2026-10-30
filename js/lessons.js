/**
 * Lessons page: copy buttons on code blocks, and highlight the sidebar
 * topic for the lesson currently on screen ("scroll-spy").
 */
(() => {
    'use strict';

    const { addCopyButtons } = JSHub.copyCode;

    const ACTIVE_CLASS = 'topic-nav__link--active';

    function highlightCurrentTopic() {
        const links = [...document.querySelectorAll('.topic-nav__link')];
        if (!links.length || !('IntersectionObserver' in window)) return;

        const linkById = new Map(links.map(link => [link.hash.slice(1), link]));

        const setActive = activeLink => {
            links.forEach(link => {
                const isActive = link === activeLink;
                link.classList.toggle(ACTIVE_CLASS, isActive);
                // Tells screen readers which topic is current, not only sighted users.
                if (isActive) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        };

        // The margins shrink the "viewport" to a band near the top of the screen,
        // so a lesson counts as current once its top reaches that band.
        const observer = new IntersectionObserver(
            entries => {
                entries
                    .filter(entry => entry.isIntersecting)
                    .forEach(entry => setActive(linkById.get(entry.target.id)));
            },
            { rootMargin: '-20% 0px -65% 0px' },
        );

        document.querySelectorAll('.lesson[id]').forEach(lesson => observer.observe(lesson));
    }

    addCopyButtons();
    highlightCurrentTopic();
})();
