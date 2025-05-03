function initializeChessboard() {
    let lastClicked
    const chessboard = document.createElement("div")
    chessboard.classList.add("chessboard")
  
    for (let row = 1; row <= 8; row++) {
      for (let col = 1; col <= 8; col++) {
        const square = document.createElement("div")
        square.classList.add("square")
        square.id = `square-${row}-${col}`
  
        if ((row + col) % 2 === 0) {
          square.classList.add("white")
        } else {
          square.classList.add("black")
        }
  
        square.addEventListener("click", () => {
          if (square.classList.contains("red")) {
            square.classList.remove("red")
          } else {
            square.classList.add("red")
          }
  
          if (lastClicked && lastClicked !== square) {
            lastClicked.classList.remove("red")
          }
  
          lastClicked = square
        })
  
        chessboard.appendChild(square)
      }
    }
  
    document.body.appendChild(chessboard)
  }
  
  initializeChessboard()

  //testing