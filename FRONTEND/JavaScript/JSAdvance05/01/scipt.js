class AlooChat {
  constructor(name) {
    this.name = name; // every customer has his own name
    this.price = 30; // every customer has his own price
  }

  Pack() {
    // method inside class
    console.log("pack kar do");
  }
}

// Prototype = shared method, added from outside the class
// All customers can use it, but only ONE copy is made in memory
AlooChat.prototype.sharedPlate = function () {
  console.log("This plate is shared by all customers");
};

let customer1 = new AlooChat("Raja");
let customer2 = new AlooChat("BsdkBala");

customer1.Pack(); // pack kar do
customer1.sharedPlate(); // This plate is shared by all customers
customer2.sharedPlate(); // same method, customer2 also uses it

console.log(customer1.name); // Raja
console.log(customer2.name); // BsdkBala
