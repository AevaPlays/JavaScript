// Import Rectangle class
import { Rectangle } from "./rectangle.js";

// Square class inherits from Rectangle
export class Square extends Rectangle {
  constructor(side) {
    super(side, side); // A square is a rectangle with equal width and height
  }
}

// Create an instance of Square
export const square = new Square(4);
