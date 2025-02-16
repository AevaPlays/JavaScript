function calculateFines(carData) {
  const cars = JSON.parse(carData);  // Parse the stringified JSON to an array of cars
  const fines = [];

  // Iterate over each car to calculate fines
  cars.forEach(car => {
    const [make, model, reg, year, fuel] = car;
    let fine = 0;

    // Check for fines based on the business logic
    if (year < 2000) {
      fine = 20;  // €20 fine for cars registered before 2000
    } else if (fuel === "diesel" && year < 2015) {
      fine = 10;  // €10 fine for diesel cars registered before 2015
    }

    // If a fine exists, add the car to the fines array
    if (fine > 0) {
      fines.push({
        reg: reg,
        year: year,
        fuel: fuel,
        fine: fine
      });
    }
  });

  // Calculate the total fine sum
  const totalFines = fines.reduce((sum, car) => sum + car.fine, 0);

  // Return the result as a stringified JSON
  return JSON.stringify({ totalFines, cars: fines });
}