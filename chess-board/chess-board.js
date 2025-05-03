function initializeChessboard() {
    const chessboard = document.createElement("div")
    chessboard.classList.add("chessboard")
  
    for (let row = 1; row <= 8; row++) {
      for (let col = 1; col <= 8; col++) {
        const square = document.createElement("div")
        square.classList.add("square")
        square.id = `square-${row}-${col}`
  
        if ((row + col) % 2 === 0) {
          square.style.backgroundColor = "rgb(255, 255, 255)"
        } else {
          square.style.backgroundColor = "rgb(0, 0, 0)"
        }
  
        square.addEventListener("click", () => {
          if (square.style.backgroundColor === "rgb(255, 0, 0)") {
            if ((row + col) % 2 === 0) {
              square.style.backgroundColor = "rgb(255, 255, 255)"
            } else {
              square.style.backgroundColor = "rgb(0, 0, 0)"
            }
          } else {
            square.style.backgroundColor = "rgb(255, 0, 0)"
          }
        })
  
        chessboard.appendChild(square)
      }
    }
  
    document.body.appendChild(chessboard)
  }
  
  initializeChessboard()