// Mentor Notes: Class, constructor aur prototype shared method
// Hinglish: class = blueprint; har customer ek object (instance) banega
class AlooChat {
// Hinglish: new AlooChat(...) par constructor chalta hai; this.name/price har customer ke apne (instance properties)
  constructor(name) {
    this.name = name; // every customer has his own name
    this.price = 30; // every customer has his own price
  }

// Hinglish: class method prototype par rehta hai, har instance share karta hai
  Pack() {
    // method inside class
    console.log("pack kar do");
  }
}

// Prototype = shared method, added from outside the class
// All customers can use it, but only ONE copy is made in memory
// Hinglish: class ke bahar prototype par method joda; sab instances ko milega, memory me ek hi copy
AlooChat.prototype.sharedPlate = function () {
  console.log("This plate is shared by all customers");
};

// Hinglish: new keyword se do alag instances bane
let customer1 = new AlooChat("Raja");
let customer2 = new AlooChat("BsdkBala");

customer1.Pack(); // pack kar do
customer1.sharedPlate(); // This plate is shared by all customers
customer2.sharedPlate(); // same method, customer2 also uses it

console.log(customer1.name); // Raja
console.log(customer2.name); // BsdkBala

/*
  ================= Important Concepts =================
  - Instance properties (name, price) har object ki apni hoti hain; methods prototype par shared hote hain.
  - Prototype chain: customer1.sharedPlate pehle object me, phir AlooChat.prototype me dhundha jata hai.
  - new keyword: naya object banta hai, this usse bind hota hai, prototype link hota hai, object return hota hai.
  ================= Interview Questions =================
  Q1. What is the prototype in JavaScript?
  A1. Every object has an internal link to a prototype object from which it inherits properties and methods; this forms the prototype chain.
  Q2. Difference between instance property and prototype method?
  A2. Instance properties are unique per object and stored on the object; prototype methods are shared by all instances, saving memory.
  Q3. What does the new keyword do?
  A3. It creates a new object, links its prototype to the constructor's prototype, binds this, runs the constructor, and returns the object.
*/
