// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
const myname = 'Harneet';
const city = 'Toronto';

let visits = 0;
visits = visits + 1;

show(`Hello, ${myname} from ${city}. Visits: ${visits}.`)

// Task 2: Function and if (ticketLabel)

function  ticketLabel(age) {
if (age<12) {
    return "child";
}
else if (age<65) {
    return "adult";
}
return 'senior';
}

show(ticketLabel(8))
show(ticketLabel(30))
show(ticketLabel(70))


// Task 3: Array of places

const places = ["Toronto", "Malton", "Brampton", "Mississauga", "Oakville"]

show(`Number of places: ${places.length}`)
show(`Last place: ${places[4]}`)

for (const p of places) {
  show(p);
}


// Task 4: Array of objects

const objects = [
{ title: "Latte", category: "Drinks", price: 7 },
{ title: "Tiramisu", category: "Desserts", price: 10 },
{ title: "Hot Chocolate", category: "Drinks", price: 5 },
{ title: "Pasta", category: "Meals", price: 15 },
];

for (const o of objects){
  show(`${o.title}: ${o.price}`)
}

// Task 5: Function with a loop (totalPrice)

function totalPrice(items){

  let total = 0;
  for (const i of items){
    total = total + i.price;
  }

  return total;
}

show(`Total price of all four items: $${totalPrice(objects)}`);
