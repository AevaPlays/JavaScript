// Pet Class
class Pet {
  constructor(name, age, species) {
    this.name = name;
    this.age = age;
    this.species = species;
  }

  makeSound() {
    console.log(`I am a ${this.species}`);
  }
}

// Dog Class - Inherits from Pet
class Dog extends Pet {
  constructor(name, age, breed, favoriteToy) {
    super(name, age, 'Dog'); // Calls the parent class constructor with 'Dog' as species
    this.breed = breed;
    this.favoriteToy = favoriteToy;
  }

  fetch() {
    console.log(`${this.name} is fetching its ${this.favoriteToy}`);
  }
}

// Cat Class - Inherits from Pet
class Cat extends Pet {
  constructor(name, age, color, favoriteNapSpot) {
    super(name, age, 'Cat'); // Calls the parent class constructor with 'Cat' as species
    this.color = color;
    this.favoriteNapSpot = favoriteNapSpot;
  }

  purr() {
    console.log(`${this.name} purrs on the ${this.favoriteNapSpot}`);
  }
}