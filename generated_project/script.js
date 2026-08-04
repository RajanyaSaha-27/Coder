// script.js - Logic for Simple Counter App
// -------------------------------------------------
// This script handles user interactions for the counter application.
// It updates the displayed count, synchronises the input field, and
// provides increment/decrement functionality via buttons.

// Wait for the DOM to be fully loaded before accessing elements.
document.addEventListener('DOMContentLoaded', () => {
    // Grab references to DOM elements.
    const inputEl = document.getElementById('userInput');
    const countDisplayEl = document.getElementById('countDisplay');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');

    // Internal state: current count (number).
    let currentCount = 0;

    // Helper: update the visual display and input field to match currentCount.
    function updateUI() {
        countDisplayEl.textContent = currentCount;
        // Keep the input field in sync but avoid overriding user typing when they are editing.
        // We'll set the value only if it differs.
        if (inputEl.value !== String(currentCount)) {
            inputEl.value = currentCount;
        }
    }

    // Set the count to a new value, ensuring it's a valid number.
    function setCount(newValue) {
        const parsed = Number(newValue);
        if (!Number.isNaN(parsed)) {
            currentCount = parsed;
            updateUI();
        }
    }

    // Event: user changes the number in the input field.
    inputEl.addEventListener('input', (e) => {
        // Parse the current value; if empty, treat as 0.
        const val = e.target.value;
        if (val === '' || val === '-' || val === '+') {
            // Allow temporary empty or sign characters without updating count.
            return;
        }
        setCount(val);
    });

    // Increment button click.
    incrementBtn.addEventListener('click', () => {
        setCount(currentCount + 1);
    });

    // Decrement button click.
    decrementBtn.addEventListener('click', () => {
        setCount(currentCount - 1);
    });

    // Initialize UI with default count (0).
    updateUI();
});
