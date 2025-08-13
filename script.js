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
