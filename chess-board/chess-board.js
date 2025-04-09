// Function to initialize the chessboard and add event listeners
function initializeChessboard() {
    const chessboard = document.querySelector('.chessboard');

    // Clear any previous content in the chessboard (in case the function is called multiple times)
    chessboard.innerHTML = '';

    // Create 64 squares dynamically
    for (let row = 1; row <= 8; row++) {
        for (let col = 1; col <= 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.id = `square-${row}-${col}`;

            // Alternate colors for the chessboard pattern
            if ((row + col) % 2 === 0) {
                square.style.backgroundColor = 'rgb(255, 255, 255)'; // White square (pure white)
            } else {
                square.style.backgroundColor = 'rgb(0, 0, 0)'; // Black square (pure black)
            }

            // Add click event to toggle color
            square.addEventListener('click', () => {
                // Toggle between red and original color
                if (square.style.backgroundColor === 'rgb(255, 0, 0)') {
                    // If square is red, revert to original color (white or black)
                    if ((row + col) % 2 === 0) {
                        square.style.backgroundColor = 'rgb(255, 255, 255)'; // White square (pure white)
                    } else {
                        square.style.backgroundColor = 'rgb(0, 0, 0)'; // Black square (pure black)
                    }
                } else {
                    // Change the square color to red when clicked
                    square.style.backgroundColor = 'rgb(255, 0, 0)'; // Red color
                }
            });

            // Append the square to the chessboard
            chessboard.appendChild(square);
        }
    }
}

// Initialize the chessboard once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initializeChessboard);
