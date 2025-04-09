function initializeChessboard() {
    const chessboard = document.querySelector('.chessboard');  // The parent div where squares will be added
    let isWhite = true;  // Start with a white square

    // Create 8 rows of 8 squares (total of 64)
    for (let row = 1; row <= 8; row++) {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('row');

        // Create 8 squares in each row
        for (let col = 1; col <= 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.id = `square-${row}-${col}`;  // Set the ID based on row and column (e.g., square-1-1)

            if (isWhite) {
                square.classList.add('white');
            } else {
                square.classList.add('black');
            }

            square.addEventListener('click', function () {
                if (square.style.backgroundColor === 'red') {
                    square.style.backgroundColor = '';
                } else {
                    square.style.backgroundColor = 'red';
                }
            });

            rowDiv.appendChild(square);
            isWhite = !isWhite;  // Alternate the color of the next square
        }

        chessboard.appendChild(rowDiv);
        isWhite = !isWhite;  // After each row, alternate the starting square color for the next row
    }
}

window.onload = initializeChessboard;
