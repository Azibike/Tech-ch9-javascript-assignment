// Question 1
var bunny = "Sandra";
let dog = "Crust";
const cat = "Phyna";

console.log(bunny);
console.log(dog);
console.log(cat);

// Question 2
console.log("1bunny - invalid, correct version bunny1")
console.log("_bunny - valid")
console.log("$bunny - valid")
console.log("-bunny - invalid, correct version _bunny")
console.log("@bunny - invalid, correct version bunny")
console.log("bunnyName - valid")


// Question 3
console.log(pet);
var pet = "Lucy";

//console.log(animal);
//let animal = "tom";


// Question 4
let globalAnimal = "Dog";

function animalName(){
  let localAnimal = "cat";

  console.log(localAnimal);
  console.log(globalAnimal);
}

animalName();


// Question 5
let bunnyProfile = {
  name: "Sandra",
  age: 3,
  isHappy: true
};


console.log(bunnyProfile.name);
console.log(bunnyProfile.age);
console.log(bunnyProfile.isHappy);

// Question 6
console.log(3.14, typeof 3.14);
console.log("Lucy", typeof "Lucy");
console.log(true, typeof true);
console.log(null, typeof null);
console.log(undefined, typeof undefined);
console.log(Symbol("Lucy"), typeof Symbol("Lucy"));
console.log({ name: 'Lucy' }, typeof{ name: 'Lucy' });
console.log(['Lucy', 'Tom'], typeof['Lucy', 'Tom']);

// Question 7
let mixedDataTypes = [ 
  true,
  3,
  "Lucy",
  null,
  undefined,
  { name: "Tom" }
]

console.log(mixedDataTypes);
console.log(mixedDataTypes.length);

// Question 8
//function sumBunnies() {
//  let blackBunnies = 10;
//  let whiteBunnies = 20;
//  return blackBunnies + whiteBunnies;
//}
//console.log(sumBunnies());

//Question 9
function sumBunnies(blackBunnies,  whiteBunnies){
  return blackBunnies + whiteBunnies;
};

console.log(sumBunnies (10, 20));
console.log(sumBunnies(7, 3));

//Question 10
//Anonymous function:
let bunnyTotal = function(blackBunnies, whiteBunnies){
return blackBunnies + whiteBunnies;
};

console.log(bunnyTotal(10, 20));

//Arrow function
let bunnyTotalArrow = (blackBunnies, whiteBunnies) => {
return blackBunnies + whiteBunnies;
}

console.log(bunnyTotalArrow(10, 20));

//// Question 11
(function() {
let blackBunnies = 10;
let whiteBunnies = 20;

console.log(blackBunnies + whiteBunnies);
})();


//Question 12

const bunnies = ["Sandra", "Lucy", "Chloe", "Jessica", "Ivanah", "Tania"];

bunnies.push("Mario");
bunnies.unshift("Luigi");

let lucyIndex = bunnies.indexOf("Lucy");
bunnies.splice(lucyIndex, 1);

console.log(bunnies);

// Question 13

const bunniesQ13 = ["Bob", "Ray", "Tom", "Jim"];

console.log(bunniesQ13[0]);
console.log(bunniesQ13[bunniesQ13.length - 1]);
console.log(bunniesQ13.indexOf("Tom"));

let bunniesCopy =  [...bunniesQ13];

console.log(bunniesCopy);

//Question 14

const bunniesQ14 = ["Bob", "Ray", "Tom", "Jim"];

for (let i = 0; i < bunniesQ14.length; i++) {
  console.log("Bunny " + bunniesQ14[i] + " is scheduled for a");
}


//Question 15
const nestedArrays = [
  ['Lucy', 'Tom'], ['Molly', 'Bella'],
];

console.log(nestedArrays[0][0]);
console.log(nestedArrays [1][1]);

//Question 16
const bunnyQ16 = {
  name: "Lucy",
  age: 3,
  isHappy: true,
};

const bunnyJson = JSON.stringify(bunnyQ16);

console.log(bunnyJson);

//Question 17
let bunnyJSONQ17 = '{"name":"Lucy","age":3}';

let bunnyObject = JSON.parse(bunnyJSONQ17);
console.log(bunnyObject.name);
console.log(bunnyObject.age);


// Question 18
let bunny_age = 3;
let dog_age = '3';

console.log(bunny_age == dog_age);
console.log(bunny_age === dog_age);
console.log(bunny_age != dog_age);
console.log(bunny_age !== dog_age);


//Question 19
const bunniesQ19 = ["Lucy", "Tom"];
const dogsQ19 = ["Rox", "Smurf", "Bella"];

//bunniesQ19 length = 2
//dogsQ19 length = 3

if(bunniesQ19.length <= dogsQ19.length) {

console.log("There are more dogs than bunnies");
}
else {
  ("There are more bunnies than dogs");
}

// Question 20 - if/else
let bunnyHealth = "healthy";

if (bunnyHealth === "healthy") {
  console.log("The bunny is healthy");
} else if (bunnyHealth === "sick") {
  console.log("The bunny is sick");
} else {
  console.log("The bunny's health is unknown");
}

// Question 20 - switch
switch (bunnyHealth) {
  case "healthy":
    console.log("The bunny is healthy");
    break;

  case "sick":
    console.log("The bunny is sick");
    break;

  default:
    console.log("The bunny's health is unknown");
}

// Question 20 - ternary
console.log(
  bunnyHealth === "healthy"
    ? "The bunny is healthy"
    : "The bunny is not healthy"
);

// Question 21
function checkEvenOdd(number) {
  return number % 2 === 0 ? "even" : "odd";
}

console.log(checkEvenOdd(4));
console.log(checkEvenOdd(7));
console.log(checkEvenOdd(0));

// Question 22 - for loop
for (let i = 0; i < 10; i++) {
  console.log("Number " + i);
}

// Question 22 - while loop
let number = 0;

while (number < 10) {
  console.log("Number " + number);
  number++;
}

//Question 23
let numberQ23 = 9;

while (numberQ23 >= 1) {
  console.log(numberQ23);
  numberQ23--;
}

// Question 24
function sumBunniesQ24(blackBunnies, whiteBunnies) {
  if (typeof blackBunnies !== "number" || typeof whiteBunnies !== "number") {
    throw new Error("Both arguments must be numbers");
  }

  return blackBunnies + whiteBunnies;
}

try {
  console.log(sumBunniesQ24(10, "twenty"));
} catch (error) {
  console.log(error.message);
}

// Question 25
let blackBunniesQ25 = 10;
let whiteBunniesQ25 = 5;

console.log(blackBunniesQ25 === whiteBunniesQ25);

let totalBunniesQ25 = blackBunniesQ25 + whiteBunniesQ25;
console.log(totalBunniesQ25);

console.log(totalBunniesQ25 > 12);

console.log(totalBunniesQ25 > 12 ? "Yes" : "No");


//Brain Teaser 1 — The quiet loop
let carrot = 3;
while(carrot) {
  console.log("munch");
  carrot--;
}

//Brain Teaser 2 — FOR vs WHILE, same farm
const bunniesBT2 = ["Lucy", "Tom", "Molly", "Bella", "Mario", "Jim"];


// Brain Teaser 1 - for loop
for(let i = 0; i < bunniesBT2.length; i++) {
  if (bunniesBT2[i].length > 4) {
    console.log(bunniesBT2[i]);
  }
}
// Brain Teaser 2 - while loop
let i = 0;

while (i < bunniesBT2.length) {
  if (bunniesBT2[i].length > 4) {
    console.log(bunniesBT2[i]);
  }

  i++;
}

// Brain Teaser 3
const nestedArraysBT3 = [
  ['Lucy', 'Tom'],
  ['Molly', 'Bella'],
  ['Mario', 'Luigi'],
];

let count = 1;

for (let i = 0; i < nestedArraysBT3.length; i++) {
  for (let j = 0; j < nestedArraysBT3[i].length; j++) {
    console.log(count + ". " + nestedArraysBT3[i][j]);
    count++;
  }
}

// Brain Teaser 4
const bunniesBT4 = [
  { name: "Lucy", isHappy: true },
  { name: "Tom", isHappy: false },
  { name: "Molly", isHappy: true }
];

function countHappyBunnies(bunnies) {
  let happyCount = 0;

  for (let i = 0; i < bunnies.length; i++) {
    if (bunnies[i].isHappy === true) {
      happyCount++;
    }
  }

  return happyCount;
}

let happyTotal = countHappyBunnies(bunniesBT4);

console.log(
  happyTotal >= bunniesBT4.length / 2
    ? "Most bunnies are happy"
    : "Most bunnies are not happy"
);

// Snippet A
for (let i = 0; i < 5; i++) {
  console.log(i);
}


//Brain Teaser 5 — The loop that almost dies
// Snippet B
let iBT5 = 0;

while (iBT5 < 5) {
  console.log(iBT5);
  iBT5++;
}