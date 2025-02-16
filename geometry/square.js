// Square class inherits from Rectangle
class Square extends Rectangle {
  constructor(side) {
    super(side, side); // A square is a rectangle with equal width and height
    this.side = side;
  }
}

// Create an instance of the Rectangle class
const rectangleInstance = new Rectangle(5, 3);

// Create an instance of the Square class
const square = new Square(4);

// Export the class and instances
module.exports = { Square, square, rectangleInstance };
