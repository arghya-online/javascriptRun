/*// Referencing and copying

//Primitives are always copied "as a value"
//Objects are copied by reference

let like = "Toya";

let love = "Sumedha";

love = like; //love is now referencing the same value as like
console.log(like); //Toya
console.log(love); //Toya

//Objects are stord by reference, so when we copy an object, we are copying the reference to that object, not the actual object itself.

let artist = {
  name: "Sanbyasachi",
  country: "India",
  character: "Feluda",
};

let actor = artist; //actor is now referencing the same object as artist

console.table(artist);
artist.country = "Bangladesh"; //Changing the country property of the artist object
console.table(artist);
console.table(actor); //actor is also changed because it is referencing the same object as artist

//stored by referance

const ev = {
  name: "Tesla Model S",
  range: "396 miles",
  price: "$79,990",
};
console.log(ev);

ev.name = "BYD Han";
console.log(ev); //we can change the properties of an object even if it is declared as const because we are not changing the reference of the object, we are changing the properties of the object.
*/
//CLoning and merging an object

//Clone [ kyun => they copy a ref ]

// const original = {
//   k1: "v1",
//   k2: "v2",
//   k3: "v3",
// };

//Method 1 for cloning
/*let clone = {};

for (let key in original) {
  clone[key] = original[key]; //it will copy the value of each property from the original object to the clone object
}
console.table(clone);
*/
/*
//method 2 for cloning

//Object.assign(dest, ...sources)

let clone = Object.assign({}, original);
console.log(clone);
*/

//For nested objects

const nestedObj = {
  name: "Sumedha",
  age: 30,
  address: {
    city: "Cooch Behar",
    country: "India",
  },
  profession: {
    type: "Doctor",
    experience: 5,
  },
};

//Deep Cloning

const nestedClone = structuredClone(nestedObj);
console.log(nestedClone);

nestedObj.address.city = "Kolkata"; //Changing the city property of the address object in the nestedObj
console.log(nestedObj);

//structuredCLone is  global property
