// // objects  ---> Properties ----> key:value pair

// //Two ways

// let gemini = new Object(); //Object contructor
// let claude = {}; //Onbject literals

// let gpt = {
//   company: "OpenAI",
//   version: "3.5",
//   releasedYear: 2023,
// };

// console.table(gpt);

// console.log(gpt);
// console.log(gpt.company);

// gpt.type = "Language Model"; //Adding new property
// console.log(gpt);
// delete gpt.version; //Deleting a property
// console.log(gpt);

// let sonnet = {
//   company: "Anthropic", //key :value
//   version: "Claude 2",
//   releasedYear: 2024, //multiword property must be quoted
// };

// //Square bracket notation
// console.log(sonnet["company"]);
// console.log(sonnet[1]); //undefined because 1 is not a key in the object
// sonnet["type"] = "Language Model";

function getLaptop(name, price) {
  console.log("mew mew");
  return {
    brand: "Apple",
    name: name,
    price: price,
  };
}

let myMac = getLaptop("MacBook Pro", 2000); // arguments
console.table(myMac);

//search a property
console.log(myMac.ram === undefined); //true because ram is not defined in the object

console.log("ram" in myMac); //it asks if the property "ram" exists in the object myMac, it returns false because it does not exist

//Looping Object for in loop

/* Syntax
for (let key in myMac) {
  console.log(key);
}
*/

for (let key in myMac) {
  console.log(myMac[key]); //it will print the value of each property in the object myMac
}

let codes = {
  //Asia
  "+7": "Russia",
  "+86": "China",
  "+91": "India",
  //Europe
  "+44": "UK",
  "+33": "France",
  "+49": "Germany",
  //Africa
  "+254": "Kenya",
  "+234": "Nigeria",
  //USA
  "+1": "United States",
};
console.table(codes);

for (const code in codes) {
  console.log(codes[code]); //it will print the value of each property in the object codes
}

//it arranges the keys in ascending order, but it does not change the original object. Because objects in JavaScript are unordered collections of properties, the order of properties is not guaranteed. When you log the object, it may display the properties in a different order than they were defined, but this does not affect how you access the properties.
