// Object literal representing a rectangle
const rectObj = {
  width: 50,
  height: 30,
  area() {
    return this.width * this.height;
  },
  perimeter() {
    return 2 * (this.width + this.height);
  }
};

// Export the object
module.exports = { rectObj };
