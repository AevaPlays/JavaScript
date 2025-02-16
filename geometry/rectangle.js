// Rectangle Class
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }
}

// Create an instance of Rectangle
const rectangle = new Rectangle(5, 3);

// Export the class and instance
module.exports = { Rectangle, rectangle };
