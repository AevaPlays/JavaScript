// Triangle class
class Triangle {
  constructor(sideA, sideB, sideC) {
    this.sideA = sideA;
    this.sideB = sideB;
    this.sideC = sideC;
  }

  // Calculate the perimeter of the triangle
  perimeter() {
    return this.sideA + this.sideB + this.sideC;
  }

  // Calculate the area of the triangle using Heron's formula
  area() {
    const s = this.perimeter() / 2; // Semi-perimeter
    return Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
  }
}

// Create an instance of Triangle
const triangle = new Triangle(3, 4, 5);

// Export the class and instance
module.exports = { Triangle, triangle };
