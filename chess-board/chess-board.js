function initializeChessboard() {
    const chessboard = document.querySelector('.chessboard');

    // Create 64 squares
    for (let row = 1; row <= 8; row++) {
        for (let col = 1; col <= 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.id = `square-${row}-${col}`;

            // Alternate colors
            if ((row + col) % 2 === 0) {
                square.style.backgroundColor = '#fff'; // White square
            } else {
                square.style.backgroundColor = '#000'; // Black square
            }

            // Add click event to toggle color
            square.addEventListener('click', () => {
                if (square.style.backgroundColor === 'rgb(255, 225, 255)') {
                    // If square is red, reset it to its original color
                    if ((row + col) % 2 === 0) {
                        square.style.backgroundColor = '#fff'; // White square
                    } else {
                        square.style.backgroundColor = '#000'; // Black square
                    }
                } else {
                    square.style.backgroundColor = 'rgb(255, 0, 0)'; // Red color
                }
            });

            chessboard.appendChild(square); // Append the square to the chessboard
        }
    }
}

document.addEventListener('DOMContentLoaded', initializeChessboard);
