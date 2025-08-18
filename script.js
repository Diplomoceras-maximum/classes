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

// ##################################################
// Class fields
// ##################################################

// "Class fields" is a syntax that allows any properties to be added, for example:

class User {
  name = "John";

  sayHi() {
    alert(`Hello, ${this.name}!`);
  }
}

new User().sayHi(); // Hello, John!

// 1. They are declared with an " = "
// 2. The difference is that they are set on individual objects, not User.prototype
alert(User.prototype.name); // undefined

// Another example:

class User {
  name = prompt("Name, please?", "John");
}

let user3 = new User();
alert(user3.name); // John

/* ##### Making bound methods with class fields ##### */

// JavaScript has a dynamic "this", it depends on the context of the call
// If an object method is passed around and called in another context, "this" wont be a reference to its object any more

// Example:

class Button {
  constructor(value) {
    this.value = value;
  }

  click() {
    alert(this.value);
  }
}

let button = new Button("hello");
setTimeout(button.click, 1000); // undefined

// This is because "this" gets "lost"
// There are two ways to fix this:
// 1. pass a wrapper-function, such as setTimeout (() => button.click(), 1000)
// 2. Bind the method to object

// Class fields provide another way to do this, example:

class Button {
  constructor(value) {
    this.value = value;
  }
  click = () => {
    alert(this.value);
  };
}

let button2 = new Button("hello");

setTimeout(button2.click, 1000); // hello

// The class field "click = () => { ... }" is created on a per-object basis, there is a seperate function for each Button object, with "this" inside it referencing that object
// button.click can be passed around anywhere and the value of "this" will always be correct
// This is very useful for event listeners

// ##################################################
// Extends keyword
// ##################################################

// The "extends" keyword is used in class declarations or class expressions to create a class that is a child of another class
// The child class inherits all the methods from the parent class
// Inheritence is useful for code reusability

// Example:

class Car {
  constructor(brand) {
    this.carname = brand;
  }
  present() {
    return "I have a " + this.carname;
  }
}

class Model extends Car {
  constructor(brand, mod) {
    super(brand);
    this.model = mod;
  }
  show() {
    return this.present() + ", it is a " + this.model;
  }
}

mycar = new Model("Ford", "Mustang");
document.getElementById("demo").innerHTML = mycar.show(); // I have a Ford, it is a Mustang

// Summary:
// 1. The super() method refers to the parent class
// 2. By calling the super() method in the constructor method, it calls the parent's constructor method and gets access to the parent's properties and methods

// ##################################################
// Private elements
// ##################################################

// Private elements are counterparts of regular class elements by instead are declared with a has "#" prefix before
// Private elements cannot be referenced outside of the class

/* Syntax:

#privateVariable;

#privateVariableWithInitialiser = 12;

#privateMethod() {
  //
}

*/

// Additionally:
// 1. All private elements declared within a class must be unique (getters/setters are an exception)
// 2. The private element declared cannot be a constructor
// 3. Private elements cannot be accessed outside of the class and will throw syntax errors

// ##################################################
// Static keyword
// ##################################################

// The "static" keyword defines a static method or field for a class
// Static properties cannot be directly access on instances of the class, instead they are accessed on the class itself
// Static methods are often used as utility functions, such as functions to create or clone objects, whereas static properties are useful for caches, fixed-configuration, or any other data you dont need to be replicated across instances

// Example:

class ClassWithStaticMethod {
  static staticProperty = "someValue";
  static staticMethod() {
    return "static method has been called.";
  }
  static {
    console.log("Class static initialization block called");
  }
}

console.log(ClassWithStaticMethod.staticProperty);
// Expected output: "someValue"
console.log(ClassWithStaticMethod.staticMethod());
// Expected output: "static method has been called."

/* Syntax:

class ClassWithStatic {
  static staticField;
  static staticFieldWithInitializer = value;
  static staticMethod() {
    // …
  }
}

*/

// Additionally:
// 1. The name of static property cannot be "prototype"
// 2. The name of a class field cannot be "constructor"
