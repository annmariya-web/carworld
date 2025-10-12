
    // Add Car
    function addCar() {
      let cars = JSON.parse(localStorage.getItem("cars")) || [];
      let id = document.getElementById("carId").value.trim();

      if (cars.some((car) => car.id === id)) {
        alert("Car ID already exists!");
        return;
      }

      let file = document.getElementById("carImage").files[0];
      if (!file) {
        alert("Please upload an image!");
        return;
      }

      const reader = new FileReader();
      reader.onload = function (event) {
        let car = {
          id,
          name: document.getElementById("carName").value,
          brand: document.getElementById("carBrand").value,
          year: document.getElementById("carYear").value,
          fuel: document.getElementById("fuelType").value,
          transmission: document.getElementById("transmission").value,
          price: document.getElementById("price").value,
          mileage: document.getElementById("mileage").value,
          image: event.target.result, // Base64 image
        };

        cars.push(car);
        localStorage.setItem("cars", JSON.stringify(cars));
        alert("Car added successfully!");

      };
      reader.readAsDataURL(file);
    }


    // Retrieve Car
    function retrieveCar() {
      let id = document.getElementById("searchId").value.trim();
      let cars = JSON.parse(localStorage.getItem("cars")) || [];
      let car = cars.find((c) => c.id === id);
      let resultDiv = document.getElementById("searchResult");

      if (car) {
        resultDiv.innerHTML = `
          <div class="card p-3 shadow-sm">
            <h5><i class="fa-solid fa-car"></i> Car Details</h5>
            <img src="${car.image}" width="200" class="mt-2 mb-3" alt="Car Image">
            <p><b>ID:</b> ${car.id}</p>
            <p><b>Name:</b> ${car.name}</p>
            <p><b>Brand:</b> ${car.brand}</p>
            <p><b>Year:</b> ${car.year}</p>
            <p><b>Fuel:</b> ${car.fuel}</p>
            <p><b>Transmission:</b> ${car.transmission}</p>
            <p><b>Price:</b> ${car.price}</p>
            <p><b>Mileage:</b> ${car.mileage}</p>
          </div>`;
      } else {
        resultDiv.innerHTML = `<div class="alert alert-warning">No car found with ID ${id}</div>`;
      }
    }
 // Delete Car
function removeRec() {
  let id = document.getElementById("delKy").value.trim();
  let cars = JSON.parse(localStorage.getItem("cars")) || [];
  let newCars = cars.filter((car) => car.id !== id);

  if (cars.length === newCars.length) {
    alert("Car ID not found!");
    return;
  }

  localStorage.setItem("cars", JSON.stringify(newCars));
  alert("Car deleted successfully!");
  
  // Clear search results display
  document.getElementById("searchResult").innerHTML = "";

  // Clear the delete input field
  document.getElementById("delKy").value = "";

  // Update all cars display if you have a showCars() function
  if (typeof showCars === "function") showCars();
}

// Clear all cars
function clearAll() {
  localStorage.clear();
  alert("All records cleared!");

  // Clear any displayed search results
  document.getElementById("searchResult").innerHTML = "";

  // Clear all input fields if needed
  document.getElementById("delKy").value = "";
  document.getElementById("searchId").value = "";

  // Update all cars display if you have a showCars() function
  if (typeof showCars === "function") showCars();
}
