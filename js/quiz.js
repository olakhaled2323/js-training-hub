/**
 * Quiz page: progress bar, grading and reset.
 *
 * The answer key lives in the HTML (data-answer on each <fieldset>), so a
 * question and its answer are edited in one place, and the question count
 * is never hard-coded.
 */
(() => {
    'use strict';

    const { el, scrollBehavior } = JSHub.dom;

    const PASS_RATIO = 0.6;

    const form = document.getElementById('quiz-form');
    const questions = form ? [...form.querySelectorAll('.question[data-answer]')] : [];
    const scoreBox = document.getElementById('score');
    const progressText = document.querySelector('.progress__text');
    const progressTrack = document.querySelector('.progress__track');
    const progressFill = document.querySelector('.progress__fill');

    /** @param {HTMLFieldSetElement} question */
    const selectedInput = question => question.querySelector('input:checked');

    function updateProgress() {
        const total = questions.length;
        const answered = questions.filter(selectedInput).length;
        progressText.textContent = `${answered} of ${total} answered`;
        progressFill.style.width = `${(answered / total) * 100}%`;
        progressTrack.setAttribute('aria-valuenow', String(answered));
    }

    function clearMarks() {
        questions.forEach(question => {
            question.classList.remove('question--correct', 'question--wrong');
            question.querySelector('.question__note')?.remove();
            question.querySelector('.question__option--answer')?.classList.remove('question__option--answer');
        });
    }

    /**
     * Mark one question and return whether it was right.
     *
     * @param {HTMLFieldSetElement} question
     * @returns {{ correct: boolean, answered: boolean }}
     */
    function gradeQuestion(question) {
        const selected = selectedInput(question);
        const correctInput = question.querySelector(`input[value="${question.dataset.answer}"]`);
        const correct = selected === correctInput;

        if (correct) {
            question.classList.add('question--correct');
        } else {
            question.classList.add('question--wrong');
            correctInput.closest('.question__option').classList.add('question__option--answer');
            const answerText = correctInput.nextElementSibling.textContent;
            question.append(
                el(
                    'p',
                    'question__note',
                    `${selected ? 'Not quite.' : 'No answer selected.'} Correct answer: ${answerText}`,
                ),
            );
        }
        return { correct, answered: selected !== null };
    }

    function showScore(results) {
        const total = results.length;
        const score = results.filter(r => r.correct).length;
        const wrongNumbers = results
            .map((r, index) => (r.correct ? null : index + 1))
            .filter(n => n !== null);
        const unanswered = results.filter(r => !r.answered).length;
        const passed = score >= total * PASS_RATIO;

        scoreBox.classList.toggle('score--pass', passed);
        scoreBox.classList.toggle('score--fail', !passed);

        const headline = el(
            'strong',
            'score__headline',
            `${passed ? '✓ You passed!' : '✗ Keep practising.'} Score: ${score} / ${total}`,
        );

        let detailText = 'Perfect score — well done!';
        if (wrongNumbers.length) {
            detailText = `To review: question ${wrongNumbers.join(', ')}`;
            if (unanswered) detailText += ` (${unanswered} unanswered)`;
        }
        const detail = el('span', 'score__detail', detailText);

        const retry = el('button', 'btn btn--outline score__retry', 'Try again');
        retry.type = 'button';
        retry.addEventListener('click', resetQuiz);

        // Replacing the children of the role="status" region makes screen readers announce the result.
        scoreBox.replaceChildren(headline, detail, retry);
        scoreBox.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
    }

    function checkQuiz(event) {
        event.preventDefault();
        clearMarks();
        showScore(questions.map(gradeQuestion));
    }

    function resetQuiz() {
        form.reset();
        clearMarks();
        scoreBox.replaceChildren();
        scoreBox.classList.remove('score--pass', 'score--fail');
        updateProgress();
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
        // Move keyboard focus somewhere sensible, since the retry button just disappeared.
        questions[0]?.querySelector('input')?.focus({ preventScroll: true });
    }

    if (form) {
        progressTrack.setAttribute('aria-valuemax', String(questions.length));
        form.addEventListener('change', updateProgress);
        form.addEventListener('submit', checkQuiz);
        updateProgress();
    }
})();
