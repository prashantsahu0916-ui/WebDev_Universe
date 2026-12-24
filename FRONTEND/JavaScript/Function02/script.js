// Mentor Note: Pure vs Impure functions - same input par same output, ya bahar ki state badalna.
//##  Pure & Impure Functions

//###  Pure Function
//A **pure function** always gives the same output for the same input and does not modify anything outside its scope.

//```js
// Pure Function Example
function add(a, b) {
  return a + b;
}

console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5 (Same input → same output)

//###  Impure Function
//An **impure function** changes external variables or depends on them.

//```js
let count = 0;

function increase() {
  count++; // modifies external variable
  return count;
}

console.log(increase()); // 1
console.log(increase()); // 2 (Changes external state)

/*
Important Concepts:
- Pure function: same input = hamesha same output, aur bahar ki koi cheez (global variable, DOM, file) nahi badalta. add(2,3) har baar 5 dega. Test karna aur samajhna asaan hota hai.
- Impure function: bahar ki state par depend karta hai ya use badalta hai. increase() har call par count badha deta hai, isliye output har baar alag (1, 2, 3...).
- Side effect: function ke bahar hone wala koi bhi badlav (global variable change, console.log, API call) side effect kehlata hai; pure function me side effect nahi hota.
- Real project me jaha ho sake pure functions rakho, impure hissa (state update, API) alag rakho - bug kam hote hain.

Interview Questions:
Q1. What is a pure function?
A. A pure function always returns the same output for the same input and has no side effects, meaning it does not modify anything outside its scope.
Q2. Why is increase() in this file an impure function?
A. Because it modifies the external variable count, so repeated calls with no arguments return different values: 1, then 2.
Q3. Why are pure functions preferred?
A. They are predictable, easy to test, easy to reuse, and do not create hidden bugs by changing shared state.
*/
