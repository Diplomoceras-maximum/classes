// ##################################################
// Classes
// ##################################################

/* ##### Class Syntax #####

class MyClass {
  // class methods
  constructor() { ... }
  method1() { ... }
  method2() { ... }
  method3() { ... }
  ...
}

*/

// 1. Then you use new MyClass() to create a new object will all the listed methods
// 2. The constructor() method is called automatically by new, so the object can be initialised there

// Example:

class User {
  // Constructor
  constructor(name) {
    this.name = name;
  }

  // Method
  sayHi() {
    alert(this.name);
  }
}

// Usage:
let user = new User("John");
user.sayHi();

// When new User("John") is called:
// 1. A new object is created
// 2. The constructor runs with the given argument and assigns it to this.name
// 3. Then object methods can be called using, such as user.sayHi()

// ##################################################
// What is a class?
// ##################################################

// In JavaScript, a class is a kind of function, example:

class User {
  constructor(name) {
    this.name = name;
  }
  sayHi() {
    alert(this.name);
  }
}

// proof: User is a function
alert(typeof User); // function

// What class User { ... } construct does is:
// 1. Creates a function named User, that becomes the result of the class declaration. The function code is taken from the constructor method
// 2. Stores class methods, such as sayHi, in User.prototype
// 3. After new User object is created, when the method is called, it's taken from the prototype, so the object has access to class methods

// ##################################################
// Class Expressions
// ##################################################

// Classes just like functions, can be defined inside another expression, example:

let User = class {
  sayHi() {
    alert("Hello");
  }
};

// If a class expression has a name, it is visible inside the class only
new User().sayHi(); // works, shows MyClass definition
alert(MyClass); // error, MyClass name isn't visible outside of the class

// Classes can also be made dynamically, for example:

function makeClass(phrase) {
  // declare a class and return it
  return class {
    sayHi() {
      alert(phrase);
    }
  };
}

// Create a new class
let User = makeClass("Hello");

new User().sayHi(); // Hello

// ##################################################
// Getters/Setters
// ##################################################

// Just like object literals, classes can include getters/setters, computer properties, etc

// Example:

class User {
  constructor(name) {
    // invokes the setter
    this.name = name;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    if (value.length < 4) {
      alert("Name is too short.");
      return;
    }
    this._name = value;
  }
}

let user2 = new User("John");
alert(user2.name); // John

user2 = new User(""); // Name is too short.

/* ##### Computed Names [ ... ] ##### */

// Example:

class User {
  ["say" + "Hi"]() {
    alert("Hello");
  }
}

new User().sayHi();
