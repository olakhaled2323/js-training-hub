/**
 * Examples page: each "Run" button runs the same logic as the code shown
 * above it. The only difference is that it uses on-page dialogs
 * (showPrompt/showAlert) instead of the browser's prompt()/alert().
 */
(() => {
    'use strict';

    const { addCopyButtons } = JSHub.copyCode;
    const { replayAnimation } = JSHub.dom;
    const { showAlert, showPrompt } = JSHub.modal;

    const PASS_MARK = 50;
    const COUNT_AFTER = 5;

    /**
     * Same validity rule the displayed code teaches: not cancelled, not blank,
     * and a finite number (so "abc", "" and "Infinity" are rejected).
     *
     * @param {string | null} input
     * @returns {number | null} the number, or null if the input isn't valid
     */
    function toNumber(input) {
        if (input === null || input.trim() === '') return null;
        const value = Number(input);
        return Number.isFinite(value) ? value : null;
    }

    async function greet() {
        const name = await showPrompt('What is your name?');
        if (name === null || name.trim() === '') {
            await showAlert('Please enter a valid name.', 'Oops');
        } else {
            await showAlert(`Hello ${name.trim()}!`, 'Greeting');
        }
    }

    async function passOrFail() {
        const mark = toNumber(await showPrompt('Enter your mark:'));
        if (mark === null) {
            await showAlert('Please enter a valid number.', 'Oops');
        } else {
            await showAlert(mark >= PASS_MARK ? 'Pass ✓' : 'Fail ✗', 'Result');
        }
    }

    async function nextFive() {
        const start = toNumber(await showPrompt('Enter a number:'));
        if (start === null) {
            await showAlert('Please enter a valid number.', 'Oops');
            return;
        }
        // Count steps (1..5) instead of looping "i <= start + 5": for very large
        // numbers start + 1 === start, and that loop would never end.
        let output = '';
        for (let step = 1; step <= COUNT_AFTER; step++) {
            output += `${start + step} `;
        }
        await showAlert(`Next ${COUNT_AFTER} numbers: ${output.trim()}`, 'Result');
    }

    /** @param {SubmitEvent} event */
    function addNumbers(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const n1 = toNumber(form.elements.num1.value);
        const n2 = toNumber(form.elements.num2.value);
        if (n1 === null || n2 === null) {
            showAlert('Please enter valid numbers only.', 'Oops');
            return;
        }
        const result = document.getElementById('result');
        result.textContent = `Result = ${n1 + n2}`;
        replayAnimation(result, 'example__result--updated');
    }

    const EXAMPLES = { greet, passOrFail, nextFive };

    // One delegated listener for every "Run" button; data-example names the function.
    document.querySelector('.examples')?.addEventListener('click', event => {
        const button = event.target.closest('[data-example]');
        const run = button && EXAMPLES[button.dataset.example];
        if (run) run();
    });
    document.getElementById('add-form')?.addEventListener('submit', addNumbers);

    addCopyButtons();
})();
