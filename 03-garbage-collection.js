//Reachability of objects in JavaScript

//Garbage Collection is the process of automatically freeing up memory that is no longer in use by the program. In JavaScript, garbage collection is done automatically by the JavaScript engine, and it uses a technique called "mark-and-sweep" to identify and remove objects that are no longer reachable.

let temp = {
  email: "tempmail@gmail.com",
  valid: "24 hours", //min
};

console.log(temp);

//after 24 hours

temp = null; //Now the object that was previously referenced by temp is no longer reachable, and it becomes eligible for garbage collection.

console.log(temp);

const movie = {
  name: "Inception",
  release: 2010,
  director: "Christopher Nolan",
};

function coStar(actor, actress) {
  actor.coStar = actress;
  actress.coStar = actor;
  //it adds a new property coStar to the actor object and assigns the value of actress to it
  return {
    leading: actor,
    supporter: actress,
  };
}

movie.cast = coStar(
  { name: "Leonardo DiCaprio", age: 45 },
  { name: "Ellen Page", age: 33 },
);

console.log(movie);

movie = null;

console.log(movie); //Now the movie object is no longer reachable, and it becomes eligible for garbage collection. However, the actor and actress objects are still reachable through the cast property of the movie object, so they will not be garbage collected until the movie object itself is garbage collected.
