document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const resetBtn = document.getElementById('reset-btn');
    const attemptsDisplay = document.getElementById('attempts');
    const resultMessage = document.getElementById('result-message');
    
    let cards = [];
    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let attempts = 0;
    let matchedPairs = 0;
    
    // Game items - 6 pairs (12 items total)
    const gameItems = [
        '🍎', '🍌', '🍒', '🍕', '🍦', '🍩',
        '⚽', '🎮', '🎸', '🎨', '📚', '🎲'
    ];
    
    // Initialize game
    function initializeGame() {
        // Reset game state
        cards = [];
        hasFlippedCard = false;
        lockBoard = false;
        firstCard = null;
        secondCard = null;
        attempts = 0;
        matchedPairs = 0;
        attemptsDisplay.textContent = attempts;
        resultMessage.textContent = '';
        resultMessage.className = 'text-xl font-bold';
        
        // Clear game board
        gameBoard.innerHTML = '';
        
        // Create shuffled pairs
        const shuffledItems = [...gameItems.slice(0, 6), ...gameItems.slice(0, 6)]
            .sort(() => Math.random() - 0.5);
        
        // Create cards
        shuffledItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.classList.add('card', 'relative', 'h-24', 'cursor-pointer');
            card.dataset.item = item;
            
            card.innerHTML = `
                <div class="card-face card-back absolute w-full h-full flex items-center justify-center text-4xl rounded-lg">
                    <i data-feather="help-circle"></i>
                </div>
                <div class="card-face card-front absolute w-full h-full flex items-center justify-center text-4xl rounded-lg">
                    ${item}
                </div>
            `;
            
            card.addEventListener('click', flipCard);
            gameBoard.appendChild(card);
            cards.push(card);
        });
        
        feather.replace();
    }
    
    // Flip card
    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;
        
        this.classList.add('flipped');
        
        if (!hasFlippedCard) {
            // First click
            hasFlippedCard = true;
            firstCard = this;
            return;
        }
        
        // Second click
        secondCard = this;
        attempts++;
        attemptsDisplay.textContent = attempts;
        checkForMatch();
    }
    
    // Check for match
    function checkForMatch() {
        const isMatch = firstCard.dataset.item === secondCard.dataset.item;
        
        if (isMatch) {
            disableCards();
            matchedPairs++;
            
            if (matchedPairs === 2) {
                // Win condition - 2 correct pairs
                setTimeout(() => {
                    resultMessage.textContent = '🎉 You Won! 🎉';
                    resultMessage.classList.add('text-green-600', 'win-animation');
                    
                    // Highlight matched cards
                    document.querySelectorAll('.flipped').forEach(card => {
                        card.classList.add('bg-green-100');
                    });
                }, 500);
            }
        } else {
            unflipCards();
        }
    }
    
    // Disable matched cards
    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        
        resetBoard();
    }
    
    // Unflip unmatched cards
    function unflipCards() {
        lockBoard = true;
        
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            
            resetBoard();
        }, 1000);
    }
    
    // Reset board state
    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }
    
    // Reset game
    resetBtn.addEventListener('click', initializeGame);
    
    // Start the game
    initializeGame();
});