// Import Rectangle class
const { Rectangle } = require("./rectangle");

// Square class inherits from Rectangle
class Square extends Rectangle {
  constructor(side) {
    super(side, side); // A square is a rectangle with equal width and height
  }
}

// Create an instance of Square
const square = new Square(4);

// Export the class and instance
module.exports = { Square, square };
