// =============================================================================
// Övning 1a Console THEN

// - fetch() hämtar data från API:et.
// - response.json() omvandlar JSON-svaret till JavaScript-data.
// - forEach() går igenom alla användare.
// - user.address.street visar hur vi kommer åt ett objekt inuti ett annat objekt.

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {
    users.forEach((user) => {
      console.log("THEN");
      console.log("Id:", user.id);
      console.log("Name:", user.name);
      console.log("Street:", user.address.street);
      console.log("Zipcode:", user.address.zipcode);
      console.log("City:", user.address.city);
      console.log("-------------------");
    });
  })
  .catch((error) => console.log("Error:", error));

// =============================================================================
// Övning 1b Console ASYNC
async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  users.forEach((user) => {
    console.log("ASYNC");
    console.log("Id:", user.id);
    console.log("Name:", user.name);
    console.log("Street:", user.address.street);
    console.log("Zipcode:", user.address.zipcode);
    console.log("City:", user.address.city);
    console.log("-------------------");
  });
}

getUsers();

// Övning 2a DOM THEN
// =============================================================================
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {
    users.forEach((user) => {
      document.getElementById("users-then").innerHTML += `
        <p>THEN</p>
        <p>Id: ${user.id}</p>
        <p>Name: ${user.name}</p>
        <p>Street: ${user.address.street}</p>
        <p>Zipcode: ${user.address.zipcode}</p>
        <p>City: ${user.address.city}</p>
        <hr>
      `;
    });
  })
  .catch((error) => console.log("Error:", error));

// =============================================================================
// Övning 2b DOM ASYNC
async function getUsersAsync() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  users.forEach((user) => {
    document.getElementById("users-async").innerHTML += `
        <p>ASYNC</p>
        <p>Id: ${user.id}</p>
        <p>Name: ${user.name}</p>
        <p>Street: ${user.address.street}</p>
        <p>Zipcode: ${user.address.zipcode}</p>
        <p>City: ${user.address.city}</p>
        <hr>
      `;
  });
}

getUsersAsync();

// =============================================================================
// Övning 2c DOM TRY CATCH ASYNC
async function getUsersTryCatchAsync() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    users.forEach((user) => {
      document.getElementById("users-try-catch-async").innerHTML += `
        <p>TRY CATCH ASYNC</p>
        <p>Id: ${user.id}</p>
        <p>Name: ${user.name}</p>
        <p>Street: ${user.address.street}</p>
        <p>Zipcode: ${user.address.zipcode}</p>
        <p>City: ${user.address.city}</p>
        <hr>
      `;
    });
  } catch (error) {
    console.log("Error:", error);
  }
}

getUsersTryCatchAsync();
// =============================================================================
