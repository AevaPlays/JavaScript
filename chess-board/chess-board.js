// Function to initialize the chessboard and add event listeners
function initializeChessboard() {
    // Create the chessboard container
    const chessboard = document.createElement('div');
    chessboard.classList.add('chessboard');

    // Create 64 squares dynamically
    for (let row = 1; row <= 8; row++) {
        for (let col = 1; col <= 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.id = `square-${row}-${col}`;

            // Alternate colors for the chessboard pattern
            if ((row + col) % 2 === 0) {
                square.style.backgroundColor = 'rgb(255, 255, 255)'; // White square
            } else {
                square.style.backgroundColor = 'rgb(0, 0, 0)'; // Black square
            }

            // Add click event to toggle color
            square.addEventListener('click', () => {
                if (square.style.backgroundColor === 'rgb(255, 0, 0)') {
                    // Revert to original
                    if ((row + col) % 2 === 0) {
                        square.style.backgroundColor = 'rgb(255, 255, 255)';
                    } else {
                        square.style.backgroundColor = 'rgb(0, 0, 0)';
                    }
                } else {
                    square.style.backgroundColor = 'rgb(255, 0, 0)';
                }
            });

            // Append square to the chessboard
            chessboard.appendChild(square);
        }
    }

    // Append the chessboard to the body
    document.body.appendChild(chessboard);
}

// Initialize the chessboard once the DOM is fully loaded
//document.addEventListener('DOMContentLoaded', initializeChessboard);
