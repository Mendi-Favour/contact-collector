   // Counter functionality
        let counter = 0;
        const counterElement = document.getElementById('counter');
        const counterHistoryElement = document.getElementById('counterHistory');
        const increaseButton = document.getElementById('increase');
        const decreaseButton = document.getElementById('decrease');
        const resetButton = document.getElementById('reset');
        
        // Code generator functionality
        const codeElement = document.getElementById('randomCode');
        const generateButton = document.getElementById('generate');
        const codeLengthSlider = document.getElementById('codeLength');
        const lengthValueElement = document.getElementById('lengthValue');
        const uppercaseCheckbox = document.getElementById('uppercase');
        const lowercaseCheckbox = document.getElementById('lowercase');
        const numbersCheckbox = document.getElementById('numbers');
        const symbolsCheckbox = document.getElementById('symbols');
        const codeHistoryElement = document.getElementById('codeHistory');
        
        // Character sets for code generation
        const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
        const numberChars = '0123456789';
        const symbolChars = '!@#$%& ';
        
        // Initialize history arrays
        let counterHistory = [];
        let codeHistory = [];
        
        // Update counter display
        function updateCounter() {
            counterElement.textContent = counter;
            
            // Add visual feedback for changes
            counterElement.style.transform = 'scale(1.1)';
            setTimeout(() => {
                counterElement.style.transform = 'scale(1)';
            }, 200);
            
            // Update counter color based on value
            if (counter > 0) {
                counterElement.style.color = '#38a169';
            } else if (counter < 0) {
                counterElement.style.color = '#e53e3e';
            } else {
                counterElement.style.color = '#2d3748';
            }
            
            // Add to history
            addToCounterHistory();
        }
        
        // Add current counter value to history
        function addToCounterHistory() {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            counterHistory.unshift({
                value: counter,
                time: timeString
            });
            
            // Keep only last 5 items
            if (counterHistory.length > 5) {
                counterHistory.pop();
            }
            
            updateCounterHistoryDisplay();
        }
        
        // Update counter history display
        function updateCounterHistoryDisplay() {
            counterHistoryElement.innerHTML = '';
            
            if (counterHistory.length === 0) {
                counterHistoryElement.innerHTML = '<div class="history-item">No history yet</div>';
                return;
            }
            
            counterHistory.forEach(item => {
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';
                historyItem.textContent = `${item.value} at ${item.time}`;
                counterHistoryElement.appendChild(historyItem);
            });
        }
        
        // Generate random code
        function generateRandomCode() {
            let length = parseInt(codeLengthSlider.value);
            let charPool = '';
            
            // Build character pool based on selected options
            if (uppercaseCheckbox.checked) charPool += uppercaseChars;
            if (lowercaseCheckbox.checked) charPool += lowercaseChars;
            if (numbersCheckbox.checked) charPool += numberChars;
            if (symbolsCheckbox.checked) charPool += symbolChars;
            
            // If no character types selected, use all
            if (charPool === '') {
                charPool = uppercaseChars + lowercaseChars + numberChars;
                // Re-check the checkboxes
                uppercaseCheckbox.checked = true;
                lowercaseCheckbox.checked = true;
                numbersCheckbox.checked = true;
            }
            
            let result = '';
            for (let i = 0; i < length; i++) {
                const randomIndex = Math.floor(Math.random() * charPool.length);
                result += charPool[randomIndex];
            }
            
            // Update display
            codeElement.textContent = result;
            
            // Add visual feedback
            codeElement.style.transform = 'scale(1.05)';
            setTimeout(() => {
                codeElement.style.transform = 'scale(1)';
            }, 200);
            
            // Add to history
            addToCodeHistory(result);
        }
        
        // Add generated code to history
        function addToCodeHistory(code) {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            codeHistory.unshift({
                code: code,
                time: timeString
            });
            
            // Keep only last 5 items
            if (codeHistory.length > 5) {
                codeHistory.pop();
            }
            
            updateCodeHistoryDisplay();
        }
        
        // Update code history display
        function updateCodeHistoryDisplay() {
            codeHistoryElement.innerHTML = '';
            
            if (codeHistory.length === 0) {
                codeHistoryElement.innerHTML = '<div class="history-item">No codes generated yet</div>';
                return;
            }
            
            codeHistory.forEach(item => {
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';
                historyItem.textContent = `${item.code} (${item.time})`;
                codeHistoryElement.appendChild(historyItem);
            });
        }
        
        // Event listeners for counter
        increaseButton.addEventListener('click', () => {
            counter++;
            updateCounter();
        });
        
        decreaseButton.addEventListener('click', () => {
            counter--;
            updateCounter();
        });
        
        resetButton.addEventListener('click', () => {
            counter = 0;
            updateCounter();
        });
        
        // Event listeners for code generator
        generateButton.addEventListener('click', generateRandomCode);
        
        codeLengthSlider.addEventListener('input', () => {
            lengthValueElement.textContent = codeLengthSlider.value;
        });
        
        // Generate an initial code on page load
        window.addEventListener('DOMContentLoaded', () => {
            updateCounter();
            generateRandomCode();
            
            // Update slider value display
            lengthValueElement.textContent = codeLengthSlider.value;
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Counter shortcuts
            if (e.key === '+' || e.key === 'ArrowUp') {
                counter++;
                updateCounter();
                e.preventDefault();
            } else if (e.key === '-' || e.key === 'ArrowDown') {
                counter--;
                updateCounter();
                e.preventDefault();
            } else if (e.key === '0' || e.key === 'Escape') {
                counter = 0;
                updateCounter();
            }
            
            // Code generator shortcut (Space or Enter)
            if ((e.key === ' ' || e.key === 'Enter') && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
                generateRandomCode();
                e.preventDefault();
            }
        });